/* Circularity AI Design System: site renderer.
   Plain JavaScript, no build step and no dependencies.
   The content lives in /content (Markdown and JSON). See "Maintain this site". */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ helpers */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const slugify = (s) => String(s).toLowerCase().replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : String(iso || '');
  };

  const S = { site: null, comps: null, tok: {}, tmap: new Map(), cache: new Map(), index: [], open: new Set(), io: null, renderId: 0, sel: 0 };

  /* ------------------------------------------------------------------ icons
     Google's Material icons as inline SVG, drawn as the library draws them, so
     the chrome and the examples work offline. Paths are copied from Google's
     24 px Material Symbols files (Outlined, weight 400; viewBox 0 -960 960 960).
     Entries with a note differ from Google's file of the same name, as they do
     in the library. Names not listed here fall back to the Material Symbols font. */
  const ICONS = {
    add: 'M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z',
    arrow_drop_down: 'M480-360 280-560h400L480-360Z',
    arrow_forward: 'm600-200-57-56 184-184H80v-80h647L544-704l56-56 280 280-280 280Z', // east, as in the library
    arrow_left_alt: 'M400-240 160-480l240-240 56 58-142 142h486v80H314l142 142-56 58Z',
    calendar_month: 'M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-188.5-11.5Q280-423 280-440t11.5-28.5Q303-480 320-480t28.5 11.5Q360-457 360-440t-11.5 28.5Q337-400 320-400t-28.5-11.5ZM640-400q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-188.5-11.5Q280-263 280-280t11.5-28.5Q303-320 320-320t28.5 11.5Q360-297 360-280t-11.5 28.5Q337-240 320-240t-28.5-11.5ZM640-240q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z',
    call_split: 'M440-160v-304L240-664v104h-80v-240h240v80H296l224 224v336h-80Zm154-376-58-58 128-126H560v-80h240v240h-80v-104L594-536Z',
    cancel: 'm336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z', // filled, as in the library
    chat_bubble: 'M80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z',
    check: 'M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z',
    auto_awesome: 'm760-600-50-110-110-50 110-50 50-110 50 110 110 50-110 50-50 110Zm0 560-50-110-110-50 110-50 50-110 50 110 110 50-110 50-50 110ZM360-160 260-380 40-480l220-100 100-220 100 220 220 100-220 100-100 220Z', // filled, as in the library
    check_circle: 'm424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z', // filled, as in the library
    chevron_left: 'M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z',
    chevron_right: 'M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z',
    close: 'm256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z',
    close_small: 'm336-280-56-56 144-144-144-143 56-56 144 144 143-144 56 56-144 143 144 144-56 56-143-144-144 144Z',
    code: 'M320-240 80-480l240-240 57 57-184 184 183 183-56 56Zm320 0-57-57 184-184-183-183 56-56 240 240-240 240Z',
    computer: 'M40-120v-80h880v80H40Zm120-120q-33 0-56.5-23.5T80-320v-440q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v440q0 33-23.5 56.5T800-240H160Zm0-80h640v-440H160v440Zm0 0v-440 440Z',
    content_copy: 'M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z',
    dark_mode: 'M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z',
    dehaze: 'M120-680v-80h720v80H120Zm0 480v-80h720v80H120Zm0-240v-80h720v80H120Z',
    delete_forever: 'm376-300 104-104 104 104 56-56-104-104 104-104-56-56-104 104-104-104-56 56 104 104-104 104 56 56Zm-96 180q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520Zm-400 0v520-520Z',
    description: 'M320-240h320v-80H320v80Zm0-160h320v-80H320v80ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520ZM240-800v200-200 640-640Z',
    devices: 'M480-540ZM80-160v-80h400v80H80Zm120-120q-33 0-56.5-23.5T120-360v-360q0-33 23.5-56.5T200-800h560q33 0 56.5 23.5T840-720H200v360h280v80H200Zm600 40v-320H640v320h160Zm-180 80q-25 0-42.5-17.5T560-220v-360q0-25 17.5-42.5T620-640h200q25 0 42.5 17.5T880-580v360q0 25-17.5 42.5T820-160H620Zm100-300q13 0 21.5-9t8.5-21q0-13-8.5-21.5T720-520q-12 0-21 8.5t-9 21.5q0 12 9 21t21 9Zm0 60Z',
    drag_indicator: 'M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z',
    edit: 'M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z',
    encrypted: 'M420-360h120l-23-129q20-10 31.5-29t11.5-42q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 23 11.5 42t31.5 29l-23 129Zm60 280q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z',
    error: 'M508.5-291.5Q520-303 520-320t-11.5-28.5Q497-360 480-360t-28.5 11.5Q440-337 440-320t11.5 28.5Q463-280 480-280t28.5-11.5ZM440-440h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z', // filled, as in the library
    expand_more: 'M720-560 480-320 240-560l56-56 184 184 184-184 56 56Z', // chevron_backward turned to point down, as in the library
    grid_view: 'M120-520v-320h320v320H120Zm0 400v-320h320v320H120Zm400-400v-320h320v320H520Zm0 400v-320h320v320H520ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z',
    history: 'M480-120q-138 0-240.5-91.5T122-440h82q14 104 92.5 172T480-200q117 0 198.5-81.5T760-480q0-117-81.5-198.5T480-760q-69 0-129 32t-101 88h110v80H120v-240h80v94q51-64 124.5-99T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-120Zm112-192L440-464v-216h80v184l128 128-56 56Z',
    house: 'M200-160v-366L88-440l-48-64 440-336 160 122v-82h120v174l160 122-48 64-112-86v366H520v-240h-80v240H200Zm80-80h80v-240h240v240h80v-347L480-739 280-587v347Zm120-319h160q0-32-24-52.5T480-632q-32 0-56 20.5T400-559Zm-40 319v-240h240v240-240H360v240Z',
    info: 'M440-280h80v-240h-80v240Zm68.5-331.5Q520-623 520-640t-11.5-28.5Q497-680 480-680t-28.5 11.5Q440-657 440-640t11.5 28.5Q463-600 480-600t28.5-11.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z', // filled, as in the library
    key_vertical: 'M443.5-736.5Q467-760 500-760t56.5 23.5Q580-713 580-680t-23.5 56.5Q533-600 500-600t-56.5-23.5Q420-647 420-680t23.5-56.5ZM500 0 320-180l60-80-60-80 60-85v-47q-54-32-87-86.5T260-680q0-100 70-170t170-70q100 0 170 70t70 170q0 67-33 121.5T620-472v352L500 0ZM340-680q0 56 34 98.5t86 56.5v125l-41 58 61 82-55 71 75 75 40-40v-371q52-14 86-56.5t34-98.5q0-66-47-113t-113-47q-66 0-113 47t-47 113Z',
    keyboard_double_arrow_left: 'M440-240 200-480l240-240 56 56-183 184 183 184-56 56Zm264 0L464-480l240-240 56 56-183 184 183 184-56 56Z',
    keyboard_double_arrow_right: 'M383-480 200-664l56-56 240 240-240 240-56-56 183-184Zm264 0L464-664l56-56 240 240-240 240-56-56 183-184Z',
    light_mode: 'M565-395q35-35 35-85t-35-85q-35-35-85-35t-85 35q-35 35-35 85t35 85q35 35 85 35t85-35Zm-226.5 56.5Q280-397 280-480t58.5-141.5Q397-680 480-680t141.5 58.5Q680-563 680-480t-58.5 141.5Q563-280 480-280t-141.5-58.5ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Zm326-268Z',
    lock: 'M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm296.5-143.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z',
    logout: 'M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z',
    mail: 'M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z',
    more_horiz: 'M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z',
    more_vert: 'M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z',
    notifications: 'M160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q80 20 130 84.5T720-560v280h80v80H160Zm320-300Zm0 420q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM320-280h320v-280q0-66-47-113t-113-47q-66 0-113 47t-47 113v280Z',
    open_in_new: 'M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z',
    remove: 'M200-440v-80h560v80H200Z',
    schedule: 'm612-292 56-56-148-148v-184h-80v216l172 172ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Z',
    search: 'M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z',
    settings: 'm370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z',
    today: 'M289-329q-29-29-29-71t29-71q29-29 71-29t71 29q29 29 29 71t-29 71q-29 29-71 29t-71-29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z',
    tv: 'M320-120v-80H160q-33 0-56.5-23.5T80-280v-480q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v480q0 33-23.5 56.5T800-200H640v80H320ZM160-280h640v-480H160v480Zm0 0v-480 480Z',
    upload_file: 'M440-200h80v-167l64 64 56-57-160-160-160 160 57 56 63-63v167ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520ZM240-800v200-200 640-640Z',
    warning: 'm40-120 440-760 440 760H40Zm468.5-131.5Q520-263 520-280t-11.5-28.5Q497-320 480-320t-28.5 11.5Q440-297 440-280t11.5 28.5Q463-240 480-240t28.5-11.5ZM440-360h80v-200h-80v200Z', // filled, as in the library
    refresh: 'M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z',
    keyboard_backspace: 'M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z',
    visibility: 'M607.5-372.5Q660-425 660-500t-52.5-127.5Q555-680 480-680t-127.5 52.5Q300-575 300-500t52.5 127.5Q405-320 480-320t127.5-52.5Zm-204-51Q372-455 372-500t31.5-76.5Q435-608 480-608t76.5 31.5Q588-545 588-500t-31.5 76.5Q525-392 480-392t-76.5-31.5ZM214-281.5Q94-363 40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200q-146 0-266-81.5ZM480-500Zm207.5 160.5Q782-399 832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280q113 0 207.5-59.5Z',
    download: 'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
    autorenew: ['M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z', '0 0 24 24'], // the older Material Icons shape, as in the library
  };
  const icon = (name, cls = '', style = '') => {
    const def = ICONS[name];
    const st = style ? ` style="${esc(style)}"` : '';
    if (!def) return `<span class="msym ${esc(cls)}"${st} aria-hidden="true">${esc(name)}</span>`;
    const [d, vb] = Array.isArray(def) ? def : [def, '0 -960 960 960'];
    return `<svg class="i ${esc(cls)}"${st} viewBox="${vb}" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  };
  // An <i data-i> keeps its style (a size or colour) when it becomes the drawn icon.
  const hydrateIcons = (root) => $$('i[data-i]', root).forEach((el) => {
    el.outerHTML = icon(el.getAttribute('data-i'), el.className.replace(/(^|\s)i(\s|$)/, ' ').trim(), el.getAttribute('style') || '');
  });

  /* ------------------------------------------------------------------ loading */
  const load = async (path, type = 'text') => {
    const key = `${type}:${path}`;
    if (S.cache.has(key)) return S.cache.get(key);
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Couldn't load ${path} (${res.status})`);
    const val = type === 'json' ? await res.json() : await res.text();
    S.cache.set(key, val);
    return val;
  };

  function parseFront(txt) {
    txt = String(txt).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const m = txt.match(/^---\s*\n([\s\S]*?)\n---\s*(\n|$)/);
    if (!m) return { front: {}, body: txt };
    const front = {};
    m[1].split('\n').forEach((line) => {
      const i = line.indexOf(':');
      if (i > 0) front[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2');
    });
    return { front, body: txt.slice(m[0].length) };
  }

  /* ------------------------------------------------------------------ tokens → CSS variables */
  const cssVar = (name) => '--' + String(name).trim().replace(/[/\s]+/g, '-');
  const isAlias = (v) => /^(→|->)/.test(String(v).trim());
  const aliasTarget = (v) => String(v).trim().replace(/^(→|->)\s*/, '').replace(/\s*\(.*\)\s*$/, '');
  function cssValue(v, unit) {
    v = String(v).trim();
    if (isAlias(v)) return `var(${cssVar(aliasTarget(v))})`;
    const m = v.match(/^#([0-9a-f]{6})\s+a([\d.]+)$/i);
    if (m) { const n = parseInt(m[1], 16); return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${m[2]})`; }
    if (unit && /^-?\d+(\.\d+)?$/.test(v)) return v + unit;
    return v;
  }
  function resolveColour(v, mode, depth = 0) {
    if (depth < 6 && isAlias(v)) {
      const t = S.tmap.get(aliasTarget(v));
      return t ? resolveColour(mode === 'dark' ? t.dark : t.light, mode, depth + 1) : 'transparent';
    }
    return String(v).trim();
  }
  function resolveSpace(v, depth = 0) {
    if (depth < 6 && isAlias(v)) {
      const name = aliasTarget(v);
      const m = name.match(/^space\/(\d+)$/);
      if (m && (S.tok.spacing.scale || []).includes(+m[1])) return +m[1];
      const t = (S.tok.spacing.tokens || []).find((x) => x.name === name);
      return t ? resolveSpace(t.value, depth + 1) : 0;
    }
    return parseFloat(v) || 0;
  }
  function buildTokenCSS() {
    const L = [], D = [];
    S.tok.colour.groups.forEach((g) => g.tokens.forEach((t) => {
      L.push(`${cssVar(t.name)}:${cssValue(t.light)};`);
      D.push(`${cssVar(t.name)}:${cssValue(t.dark)};`);
    }));
    (S.tok.spacing.scale || []).forEach((n) => L.push(`${cssVar('space/' + n)}:${n}px;`));
    (S.tok.spacing.tokens || []).forEach((t) => L.push(`${cssVar(t.name)}:${cssValue(t.value, 'px')};`));
    (S.tok.spacing.sizes || []).forEach((t) => L.push(`${cssVar(t.name)}:${cssValue(t.value, 'px')};`));
    (S.tok.radius.radii || []).forEach((r) => { if (r.name) L.push(`${cssVar(r.name)}:${cssValue(r.value, 'px')};`); });
    let st = $('#ds-tokens');
    if (!st) { st = document.createElement('style'); st.id = 'ds-tokens'; document.head.appendChild(st); }
    st.textContent = `:root{${L.join('')}}[data-theme="dark"]{${D.join('')}}`;
  }

  /* ------------------------------------------------------------------ theme */
  const themePref = () => { try { return localStorage.getItem('ds-theme') || 'system'; } catch (e) { return 'system'; } };
  function applyTheme(pref) {
    try { localStorage.setItem('ds-theme', pref); } catch (e) { /* private mode */ }
    const dark = pref === 'dark' || (pref === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    $$('#theme-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === pref)));
  }

  /* ------------------------------------------------------------------ phases */
  const PHASES = {
    planned: ['neutral', 'Planned'], draft: ['neutral', 'Draft'], review: ['information', 'In review'],
    ready: ['success', 'Ready'], caution: ['warning', 'Caution'], deprecated: ['danger', 'Deprecated'],
  };
  // Older tone names, still accepted in {{status:…}} and {{lozenge:…}}.
  const LOZENGE_ALIASES = { complete: 'success', progress: 'information', error: 'danger' };
  function statusPill(status, quiet) {
    status = status || 'draft';
    if (status === 'ready' || (quiet && status === 'draft')) return '';
    const [v, label] = PHASES[status] || PHASES.draft;
    return `<span class="ds-lozenge ds-lozenge--${v}">${label}</span>`;
  }

  /* ------------------------------------------------------------------ routes */
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, '');
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    let anchor = null;
    const qi = h.indexOf('?');
    if (qi >= 0) { anchor = new URLSearchParams(h.slice(qi + 1)).get('s'); h = h.slice(0, qi); }
    h = h.replace(/\/+$/, '');
    return { path: h || 'get-started', anchor };
  }
  const allPages = () => S.site.sections.flatMap((sec) => sec.pages.map((p) => Object.assign({ section: sec.id }, p)));
  const findPage = (path) => allPages().find((p) => p.path === path);
  const findComp = (slug) => S.comps.components.find((c) => c.slug === slug);
  const sectionLabel = (id) => (S.site.sections.find((s) => s.id === id) || {}).label || '';
  function routeLive(url) {
    const p = String(url).replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
    const pg = findPage(p);
    if (pg) return pg.status !== 'planned';
    const m = p.match(/^components\/([^/]+)(?:\/(examples|specs|usage|changelog))?$/);
    if (m) { const c = findComp(m[1]); return !!c && c.status !== 'planned'; }
    return false;
  }

  /* ------------------------------------------------------------------ inline Markdown */
  function linkHtml(text, url) {
    const label = esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    if (/^#\//.test(url)) {
      if (!routeLive(url)) return `<span class="link-planned" title="Not written yet">${label}</span>`;
      return `<a href="${esc(url)}">${label}</a>`;
    }
    if (/^https?:/i.test(url)) return `<a class="ext" href="${esc(url)}" target="_blank" rel="noopener">${label}${icon('open_in_new')}</a>`;
    // Only http(s), mailto and relative links become links; javascript:, data: and other schemes stay text.
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^mailto:/i.test(url)) return label;
    return `<a href="${esc(url)}">${label}</a>`;
  }
  function inlineShort(kind, a, b) {
    switch (kind) {
      case 'status':
      case 'lozenge': {
        const mods = a.split(/\s+/);
        const tone = LOZENGE_ALIASES[mods[0]] || mods[0];
        return `<span class="ds-lozenge ds-lozenge--${esc(tone)}${mods.includes('noled') ? ' ds-lozenge--no-led' : ''}">${esc(b || a)}</span>`;
      }
      case 'tag': return `<span class="ds-tag">${esc(a)}</span>`;
      case 'tag-active': return `<span class="ds-tag ds-tag--active">${esc(a)}</span>`;
      case 'icon': return icon(a);
      case 'kbd': return `<kbd>${esc(a)}</kbd>`;
      case 'decision': return `<span class="dec">${icon('check_circle')}Decision, ${esc(a)}</span>`;
      case 'token': {
        const t = S.tmap.get(a);
        const sw = t ? `<span class="swatch swatch--sm"><i style="background:${esc(cssValue(`→ ${a}`))}"></i></span>` : '';
        return `<span class="tok-inline">${sw}<code>${esc(a)}</code></span>`;
      }
      default: return esc(a);
    }
  }
  function inline(src) {
    let s = String(src == null ? '' : src);
    const keep = [];
    const stash = (html) => `\u0001${keep.push(html) - 1}\u0002`;
    s = s.replace(/`([^`]+)`/g, (_, c) => stash(`<code>${esc(c)}</code>`));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => stash(linkHtml(t, u)));
    s = s.replace(/\{\{\s*(lozenge|status|tag|tag-active|icon|kbd|decision|token)\s*:\s*([^}|]+?)\s*(?:\|\s*([^}]+?)\s*)?\}\}/g,
      (_, k, a, b) => stash(inlineShort(k, a, b)));
    s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/~~([^~]+)~~/g, '<del>$1</del>');
    for (let n = 0; n < 4 && /\u0001\d+\u0002/.test(s); n++) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
    return s;
  }

  /* ------------------------------------------------------------------ block Markdown */
  const hlink = (id) => `<a class="h-link" href="#" data-anchor="${id}" aria-label="Copy a link to this section">#</a>`;
  function heading(level, text, id) {
    id = id || slugify(text);
    return `<h${level} id="${id}" class="anchor-h">${inline(text)}${hlink(id)}</h${level}>`;
  }
  function splitRow(r) {
    const s = r.trim().replace(/^\|/, '').replace(/\|$/, '');
    const cells = [];
    let cur = '', code = false, short = false;
    for (let k = 0; k < s.length; k++) {
      const ch = s[k];
      if (ch === '\\' && s[k + 1] === '|') { cur += '|'; k++; continue; }
      if (ch === '`') code = !code;
      // A | inside {{lozenge:…|…}} belongs to the shortcode, not the table.
      if (!code && ch === '{' && s[k + 1] === '{') short = true;
      if (!code && ch === '}' && s[k + 1] === '}') short = false;
      if (ch === '|' && !code && !short) { cells.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  }
  function table(rows) {
    const head = splitRow(rows[0]);
    let body = rows.slice(1);
    if (body.length && /^\s*\|?\s*:?-{2,}/.test(body[0])) body = body.slice(1);
    return `<div class="doc-table-wrap"><table class="doc-table"><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead>`
      + `<tbody>${body.map((r) => `<tr>${splitRow(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function listItem(text) {
    const box = text.match(/^\[( |x)\]\s+(.*)$/i);
    if (box) return `<li class="check-item"><span class="cb${box[1].trim() ? ' is-on' : ''}"></span>${inline(box[2])}</li>`;
    return `<li>${inline(text)}</li>`;
  }
  function list(lines) {
    const ordered = /^\s*\d+\.\s/.test(lines[0]);
    const items = [];
    lines.forEach((l) => {
      const m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
      const last = items[items.length - 1];
      if (!m) {
        if (last) { const tgt = last.subs.length ? last.subs[last.subs.length - 1] : last; tgt.text += ' ' + l.trim(); }
        return;
      }
      if (m[1].length >= 2 && last) last.subs.push({ text: m[3], subs: [], ordered: /\d/.test(m[2]) });
      else items.push({ text: m[3], subs: [] });
    });
    const tag = ordered ? 'ol' : 'ul';
    return `<${tag}${items.some((i) => /^\[( |x)\]/i.test(i.text)) ? ' class="checklist"' : ''}>` + items.map((it) => {
      const sub = it.subs.length ? `<${it.subs[0].ordered ? 'ol' : 'ul'}>${it.subs.map((s) => listItem(s.text)).join('')}</${it.subs[0].ordered ? 'ol' : 'ul'}>` : '';
      return listItem(it.text).replace(/<\/li>$/, `${sub}</li>`);
    }).join('') + `</${tag}>`;
  }
  const dedent = (txt) => {
    const lines = txt.replace(/^\n+|\s+$/g, '').split('\n');
    const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
    return lines.map((l) => l.slice(pad)).join('\n');
  };
  function exampleBlock(title, html) {
    const block = /\{block\}/.test(title);
    title = title.replace(/\{block\}/g, '').trim();
    return `<div class="example"><div class="example__preview ds${block ? ' is-block' : ''}">${html}</div>`
      + `<div class="example__bar"><span class="example__name">${esc(title || 'Example')}</span><span class="example__actions">`
      + `<button class="doc-btn" data-act="code">${icon('code')}<span>Show code</span></button>`
      + `<button class="doc-btn" data-act="copy">${icon('content_copy')}<span>Copy</span></button></span></div>`
      + `<pre class="code example__code"><code>${esc(dedent(html))}</code></pre></div>`;
  }
  function ddCard(kind, text) {
    const parts = text.split(/\n\s*---\s*\n/);
    const preview = parts.length > 1 ? parts[0] : '';
    const caption = parts.length > 1 ? parts.slice(1).join('\n') : parts[0];
    return `<figure class="dd dd--${kind}">${preview.trim() ? `<div class="dd__preview ds">${preview}</div>` : ''}`
      + `<figcaption class="dd__caption"><div class="dd__label">${icon(kind === 'do' ? 'check_circle' : 'cancel')}${kind === 'do' ? 'Do' : 'Don’t'}</div>${md(caption)}</figcaption></figure>`;
  }
  const MSG = { note: ['info', 'Note'], caution: ['warning', 'Caution'], decision: ['check_circle', 'Decision'], platform: ['devices', 'Platform'] };
  function msgBlock(kind, title, bodyHtml) {
    const [ic, label] = MSG[kind] || MSG.note;
    return `<div class="msg msg--${MSG[kind] ? kind : 'note'}"><span class="msg__icon">${icon(ic)}</span><div class="msg__body">`
      + `<div class="msg__label">${esc(label)}</div>${title ? `<div class="msg__title">${inline(title)}</div>` : ''}${bodyHtml}</div></div>`;
  }
  const parseArgs = (s) => {
    const o = {};
    String(s || '').replace(/([\w-]+)=("([^"]*)"|'([^']*)'|(\S+))/g, (_, k, __, a, b, c) => { o[k] = a != null ? a : b != null ? b : c; return ''; });
    return o;
  };

  function md(src) {
    const lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    const special = (l) => /^(#{1,4}\s|```|~~~|:::|\s*\||\s*[-*]\s+|\s*\d+\.\s+|\{\{[^}]*\}\}\s*$|\s*<)/.test(l);
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim()) { i++; continue; }
      if ((m = line.match(/^(```|~~~)\s*([\w-]*)\s*(.*)$/))) {
        const fence = m[1], lang = m[2] || '', title = m[3] || '';
        const close = new RegExp(`^${fence}\\s*$`);
        const buf = [];
        i++;
        while (i < lines.length && !close.test(lines[i])) buf.push(lines[i++]);
        i++;
        if (lang === 'example') out.push(exampleBlock(title, buf.join('\n')));
        else out.push(`<pre class="${lang === 'tree' ? 'tree' : 'code'}"><code>${esc(buf.join('\n'))}</code></pre>`);
        continue;
      }
      if ((m = line.match(/^:::\s*(\w+)\s*(.*)$/))) {
        if (m[1] === 'do' || m[1] === 'dont') {
          const cards = [];
          while (i < lines.length) {
            const mm = lines[i].match(/^:::\s*(do|dont)\s*$/);
            if (!mm) { if (!lines[i].trim()) { i++; continue; } break; }
            const buf = [];
            i++;
            while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]);
            i++;
            cards.push(ddCard(mm[1], buf.join('\n')));
          }
          out.push(`<div class="dd-grid">${cards.join('')}</div>`);
          continue;
        }
        const kind = m[1], arg = m[2];
        const buf = [];
        i++;
        while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]);
        i++;
        out.push(msgBlock(kind, arg, md(buf.join('\n'))));
        continue;
      }
      if ((m = line.match(/^\{\{\s*([\w-]+)\s*(.*?)\s*\}\}\s*$/))) { out.push(shortcode(m[1], parseArgs(m[2]))); i++; continue; }
      if ((m = line.match(/^(#{2,4})\s+(.+?)\s*$/))) { out.push(heading(m[1].length, m[2])); i++; continue; }
      if (/^\s*\|/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) buf.push(lines[i++]);
        out.push(table(buf));
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const buf = [];
        while (i < lines.length && lines[i].trim() && (/^\s*([-*]|\d+\.)\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) buf.push(lines[i++]);
        out.push(list(buf));
        continue;
      }
      if (/^\s*</.test(line)) {
        const buf = [];
        while (i < lines.length && lines[i].trim()) buf.push(lines[i++]);
        out.push(buf.join('\n'));
        continue;
      }
      const buf = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !special(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
    return out.join('\n');
  }

  /* ------------------------------------------------------------------ shortcodes (built from the token files) */
  function shortcode(name, args) {
    switch (name) {
      case 'token-explorer': return tokenExplorer();
      case 'tokens': return tokenGroupTable(args.group);
      case 'spacing': return spacingTable();
      case 'spacing-scale': return spacingScaleTable();
      case 'sizes': return sizesTable();
      case 'type-styles': return typeTable();
      case 'radius': return radiusTable();
      case 'elevation': return elevationShow();
      case 'icons': return iconGallery();
      case 'icon-sizes': return iconSizes();
      case 'icon-meanings': return iconMeanings();
      case 'component-grid': return componentGrid();
      case 'section-cards': return sectionCards(args.section);
      case 'section-overview': return sectionOverview();
      default: return `<div class="msg msg--caution"><span class="msg__icon">${icon('warning')}</span><div class="msg__body"><div class="msg__label">Unknown block</div><p><code>{{${esc(name)}}}</code></p></div></div>`;
    }
  }
  const wrapTable = (head, rows, cls = '') => `<div class="doc-table-wrap"><table class="doc-table ${cls}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  function valueCell(v, mode) {
    const shown = resolveColour(v, mode);
    return `<div class="tok-val"><span class="swatch"><i style="background:${esc(cssValue(shown))}"></i></span><span>${esc(v)}</span></div>`;
  }
  const copyBtn = (text, title = 'Copy name') => `<button class="copy-btn" data-copy="${esc(text)}" title="${esc(title)}" aria-label="${esc(title)}">${icon('content_copy')}</button>`;
  function tokenRows(tokens) {
    return tokens.map((t) => `<tr data-q="${esc(`${t.name} ${t.use || ''} ${t.light} ${t.dark}`.toLowerCase())}">`
      + `<td><span class="tok-name">${esc(t.name)}</span>${copyBtn(t.name)}${t.status ? ' ' + statusPill(t.status) : ''}${t.use ? `<div class="tok-use">${inline(t.use)}</div>` : ''}</td>`
      + `<td>${valueCell(t.light, 'light')}</td><td>${valueCell(t.dark, 'dark')}</td></tr>`);
  }
  const TOK_HEAD = ['Token and use', 'Light', 'Dark'];
  function tokenGroupTable(group) {
    const g = S.tok.colour.groups.find((x) => x.name === group);
    if (!g) return `<p>No token group “${esc(group)}”.</p>`;
    return (g.note ? `<p>${inline(g.note)}</p>` : '') + wrapTable(TOK_HEAD, tokenRows(g.tokens), 'tok-table');
  }
  function tokenExplorer() {
    const groups = S.tok.colour.groups;
    const chips = ['All'].concat(groups.map((g) => g.name));
    return `<div class="tok-toolbar"><div class="ds-input tok-search">${icon('search')}<input type="search" placeholder="Search by name, use or value" aria-label="Search tokens"></div>`
      + `<div class="ds-filterbar__chips tok-chips">${chips.map((c, k) => `<button class="ds-chip${k === 0 ? ' is-active' : ''}" data-group="${esc(c)}">${esc(c)}</button>`).join('')}</div>`
      + `<div class="tok-count" aria-live="polite"></div></div>`
      + groups.map((g) => `<section class="tok-group" data-group="${esc(g.name)}">${heading(2, g.name)}${g.note ? `<p>${inline(g.note)}</p>` : ''}${wrapTable(TOK_HEAD, tokenRows(g.tokens), 'tok-table')}</section>`).join('');
  }
  function spacingTable() {
    const sp = S.tok.spacing;
    return wrapTable(['Token', 'Value', 'Scale', 'Where'], sp.tokens.map((t) => {
      const px = resolveSpace(t.value);
      return `<tr><td><span class="tok-name">${esc(t.name)}</span>${copyBtn(t.name)}</td><td>${isAlias(t.value) ? `${esc(t.value)} (${px})` : esc(t.value)}</td>`
        + `<td><div class="space-bar" style="width:${px * 4}px" title="${px} px"></div></td><td>${inline(t.where)}</td></tr>`;
    }));
  }
  function spacingScaleTable() {
    return wrapTable(['Token', 'Value', 'Scale'], (S.tok.spacing.scale || []).map((n) => `<tr><td><span class="tok-name">space/${n}</span>${copyBtn('space/' + n)}</td>`
      + `<td>${n}</td><td><div class="space-bar" style="width:${n * 4}px" title="${n} px"></div></td></tr>`));
  }
  function sizesTable() {
    return wrapTable(['Token', 'Value', 'Where'], (S.tok.spacing.sizes || []).map((t) => `<tr><td><span class="tok-name">${esc(t.name)}</span>${copyBtn(t.name)}</td>`
      + `<td>${t.desktop ? `${esc(t.value)} tablet · ${esc(t.desktop)} desktop` : esc(t.value)}</td><td>${inline(t.where)}</td></tr>`));
  }
  const WEIGHT = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
  // A style has one set of values, or one per platform (s.tablet, s.desktop); case and decoration are shared.
  const typeVals = (s, p) => (p && s[p]) || s;
  const typeCss = (s, p) => { const v = typeVals(s, p); return `font-weight:${WEIGHT[v.weight] || 400};font-size:${v.size}px;line-height:${v.lineHeight ? v.lineHeight + 'px' : 1.25};`
    + (s.case === 'upper' ? 'text-transform:uppercase;' : '') + (v.tracking ? `letter-spacing:${v.tracking / 100}em;` : '')
    + (s.decoration ? `text-decoration:${s.decoration};` : ''); };
  const typeSpec = (s, p) => { const v = typeVals(s, p); return `${v.weight} ${v.size}` + (v.lineHeight ? `/${v.lineHeight}` : '') + (s.case === 'upper' ? ', UPPER' : s.case === 'title' ? ', Title case' : '')
    + (v.tracking ? `, +${v.tracking} %` : s.case === 'upper' ? ', 0' : '') + (s.decoration === 'line-through' ? ', struck' : s.decoration === 'underline' ? ', underlined' : ''); };
  const typeSpecAll = (s) => (s.tablet ? `Tablet ${typeSpec(s, 'tablet')} · Desktop ${typeSpec(s, 'desktop')}` : typeSpec(s));
  function typeTable() {
    const t = S.tok.type;
    const name = (s) => `<td><span class="tok-name">${esc(s.name)}</span>${copyBtn(s.name)}${s.status ? ' ' + statusPill(s.status) : ''}</td>`;
    if (t.styles.some((s) => s.tablet)) {
      const cell = (s, p) => `<td class="type-cell"><span class="type-sample" style="${typeCss(s, p)}">${esc(s.sample || 'Sample')}</span><span class="type-spec">${esc(typeSpec(s, p))}</span></td>`;
      return wrapTable(['Style', 'Tablet', 'Desktop', 'Used for'], t.styles.map((s) => `<tr data-q="${esc(s.name)}">${name(s)}${cell(s, 'tablet')}${cell(s, 'desktop')}<td>${inline(s.use)}</td></tr>`));
    }
    return wrapTable(['Style', 'Sample', 'Spec', 'Used for'], t.styles.map((s) => `<tr data-q="${esc(s.name)}">${name(s)}`
      + `<td><span class="type-sample" style="${typeCss(s)}">${esc(s.sample || 'Sample')}</span></td>`
      + `<td style="white-space:nowrap">${esc(typeSpec(s))}</td><td>${inline(s.use)}</td></tr>`));
  }
  function radiusTable() {
    return wrapTable(['Radius', 'Shape', 'Where'], S.tok.radius.radii.map((r) => `<tr><td>${r.name ? `<span class="tok-name">${esc(r.name)}</span>${copyBtn(r.name)} ` : ''}<strong>${esc(r.value)}</strong></td>`
      + `<td><div class="radius-demo" style="border-radius:${Math.min(+r.value, 22)}px"></div></td><td>${inline(r.where)}</td></tr>`));
  }
  const shadowCss = (e) => (e.colour ? `${e.x}px ${e.y}px ${e.blur}px var(${cssVar(e.colour)})` : 'none');
  function elevationShow() {
    const es = S.tok.elevation.styles;
    const cards = es.filter((e) => e.colour).map((e) => `<div class="elev-card" style="box-shadow:${shadowCss(e)}">${esc(e.name)}</div>`).join('');
    return `<div class="elev-grid">${cards}</div>` + wrapTable(['Style', 'Shadow', 'Colour', 'Where'], es.map((e) => `<tr>`
      + `<td><span class="tok-name">${esc(e.name)}</span>${e.status ? ' ' + statusPill(e.status) : ''}</td>`
      + `<td style="white-space:nowrap">${esc(e.shadow)}</td><td>${e.colour ? inlineShort('token', e.colour) : '—'}</td>`
      + `<td>${inline(e.where)}</td></tr>`));
  }
  function iconSizes() {
    return wrapTable(['Size', 'Pixels', 'Use'], S.tok.icons.sizes.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.px)}</td><td>${inline(s.use)}</td></tr>`));
  }
  function iconMeanings() {
    return wrapTable(['Icon', 'Name', 'Means'], S.tok.icons.meanings.map((m) => `<tr><td><span class="msym" style="font-size:22px;color:var(--icon-default)">${esc(m.icon)}</span></td><td><code>${esc(m.icon)}</code></td><td>${inline(m.meaning)}</td></tr>`));
  }
  function iconGallery() {
    const d = S.tok.icons;
    const brand = new Set(d.brand || []);
    return `<div class="tok-toolbar"><div class="ds-input tok-search icon-search">${icon('search')}<input type="search" placeholder="Search ${d.icons.length} icons" aria-label="Search icons"></div><div class="tok-count" aria-live="polite"></div></div>`
      + `<div class="msg msg--caution font-warning"><span class="msg__icon">${icon('warning')}</span><div class="msg__body"><div class="msg__label">Icon font didn't load</div><p>The gallery draws the icons with the Material Symbols font from Google Fonts. Without it you see the names only.</p></div></div>`
      + `<div class="icon-grid">${d.icons.map((n) => `<button class="icon-tile" data-copy="${esc(n)}" data-q="${esc(n)}" title="Copy “${esc(n)}”">`
      + (brand.has(n) ? `<span class="brand-ico">${esc(n.slice(0, 1).toUpperCase())}</span>` : `<span class="msym">${esc(n)}</span>`)
      + `<span>${esc(n)}</span></button>`).join('')}</div>`;
  }
  // A card is a link, so links inside its text become plain text (no nested links).
  const stripLinks = (s) => String(s || '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');
  function compCard(c) {
    const planned = c.status === 'planned';
    const tag = planned ? 'div' : 'a';
    return `<${tag} class="card${planned ? ' is-planned' : ''}"${planned ? '' : ` href="#/components/${esc(c.slug)}"`}>`
      + (c.thumb ? `<div class="card__thumb ds" aria-hidden="true">${c.thumb}</div>` : '')
      + `<div class="card__body"><div class="card__title">${esc(c.name)}${statusPill(c.status, true)}</div><div class="card__text">${inline(stripLinks(c.use))}</div></div></${tag}>`;
  }
  function componentGrid() {
    const { groups, components } = S.comps;
    return groups.map((g) => {
      const items = components.filter((c) => c.group === g);
      return items.length ? `${heading(2, g)}<div class="cards">${items.map(compCard).join('')}</div>` : '';
    }).join('');
  }
  function pageCard(p) {
    const planned = p.status === 'planned';
    const tag = planned ? 'div' : 'a';
    return `<${tag} class="card${planned ? ' is-planned' : ''}"${planned ? '' : ` href="#/${esc(p.path)}"`}><div class="card__body">`
      + `<div class="card__title">${esc(p.label)}${statusPill(p.status, true)}</div><div class="card__text">${inline(p.blurb || '')}</div></div></${tag}>`;
  }
  function sectionCards(id) {
    const sec = S.site.sections.find((s) => s.id === id);
    if (!sec) return '';
    return `<div class="cards">${sec.pages.slice(1).map(pageCard).join('')}</div>`;
  }
  function sectionOverview() {
    return `<div class="cards">${S.site.sections.filter((s) => s.id !== 'get-started').map((s) => pageCard({ path: s.pages[0].path, label: s.label, blurb: s.blurb })).join('')}</div>`;
  }

  /* ------------------------------------------------------------------ page shells */
  const editUrl = (file) => (file ? `${S.site.repo}/edit/${S.site.branch}/content/${file}` : null);
  const extLink = (url, label) => `<a class="ext" href="${esc(url)}" target="_blank" rel="noopener">${label}${icon('open_in_new')}</a>`;
  function pageHead({ title, lead, status, notice = '' }) {
    const pill = statusPill(status, false);
    return `<h1>${esc(title)}</h1>${lead ? `<p class="lead">${inline(lead)}</p>` : ''}`
      + (pill ? `<div class="meta">${pill}</div>` : '') + notice;
  }
  function shell({ head, tabs = '', body, wide = false, file = null }) {
    const e = editUrl(file);
    return `<div class="page${wide ? ' page--wide' : ''}"><header class="page-head">${head}</header>${tabs}`
      + `<article class="doc">${body}</article>${wide ? '' : '<nav class="toc" aria-label="Contents"></nav>'}`
      + `<footer class="footer"><span>${esc(S.site.name)} ${esc(S.site.title)} · v${esc(S.site.version)} · Updated ${esc(fmtDate(S.site.updated))}</span>`
      + `<span>${extLink(S.site.repo, 'GitHub repository')}${e ? ` · ${extLink(e, 'Edit this page')}` : ''}</span></footer></div>`;
  }
  const empty = (title, text) => `<div class="empty"><strong>${esc(title)}</strong>${inline(text)}</div>`;

  async function docPage(pg) {
    if (pg.status === 'planned' || !pg.file) {
      return shell({
        head: pageHead({ title: pg.label, lead: pg.blurb, status: pg.status || 'planned' }),
        body: empty('Not written yet', 'This page is in the framework but has no content yet. [Site framework](#/get-started/framework) says what goes here.'),
      });
    }
    const { front, body } = parseFront(await load(`content/${pg.file}`));
    return shell({
      head: pageHead({ title: front.title || pg.label, lead: front.lead || '', status: pg.status }),
      body: md(body), wide: front.layout === 'wide', file: pg.file,
    });
  }

  const TABS = [['examples', 'Examples'], ['specs', 'Specs'], ['usage', 'Usage'], ['changelog', 'Changelog']];
  function splitTabs(body) {
    const parts = {};
    let cur = null, buf = [];
    const flush = () => { if (cur) parts[cur] = buf.join('\n'); buf = []; };
    body.split('\n').forEach((l) => {
      const m = l.match(/^#\s+(Examples|Specs|Usage|Changelog)\s*$/i);
      if (m) { flush(); cur = m[1].toLowerCase(); } else if (cur) buf.push(l);
    });
    flush();
    return parts;
  }
  function specsAuto(c) {
    return c.variants ? heading(2, 'Variants and properties') + `<p>${inline(c.variants)}</p>` : '';
  }
  async function compPage(c, tab) {
    if (!TABS.some(([id]) => id === tab)) tab = 'examples';
    let front = {}, parts = {};
    if (c.doc) { const pf = parseFront(await load(`content/${c.doc}`)); front = pf.front; parts = splitTabs(pf.body); }
    const notice = front.notice ? msgBlock(front.noticeKind || 'note', front.noticeTitle || '', `<p>${inline(front.notice)}</p>`) : '';
    const head = pageHead({ title: c.name, lead: front.lead || c.use, status: c.status, notice });
    const tabs = `<nav class="tabs" aria-label="${esc(c.name)} tabs">${TABS.map(([id, label]) => `<a href="#/components/${esc(c.slug)}/${id}" class="${id === tab ? 'is-active' : ''}"${id === tab ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
    let body;
    if (tab === 'specs') body = (specsAuto(c) + (parts.specs ? md(parts.specs) : '')) || empty('No specs yet', 'Add the variants and properties to this component’s entry in `content/components.json`, and sizes and tokens in a `# Specs` section of its Markdown file.');
    else if (tab === 'usage') body = parts.usage ? md(parts.usage) : md(`## Usage\n\n${c.use}`) + empty('Usage guidance not written yet', 'Add the anatomy, best practices with Do and Don’t pairs, content guidelines and related links in a `# Usage` section of this component’s Markdown file.');
    else if (tab === 'changelog') body = parts.changelog ? md(parts.changelog) : empty('No changes recorded yet', 'Record dated changes and decisions in a `# Changelog` section of this component’s Markdown file.');
    else body = parts.examples ? md(parts.examples) : empty('No examples yet', 'Examples are HTML renditions of each variant, built from the tokens. Add them in an `# Examples` section of this component’s Markdown file.');
    return shell({ head, tabs, body: `<div class="tab-body">${body}</div>`, file: c.doc });
  }

  /* ------------------------------------------------------------------ navigation */
  function compEntries() {
    const { groups, components } = S.comps;
    return groups.flatMap((g) => components.filter((c) => c.group === g)
      .map((c) => ({ path: `components/${c.slug}`, label: c.name, status: c.status, group: g })));
  }
  function renderNav(activeSec, selected) {
    if (activeSec) S.open.add(activeSec);
    $('#sidebar').innerHTML = S.site.sections.map((sec) => {
      const open = S.open.has(sec.id);
      const entries = sec.id === 'components' ? sec.pages.concat(compEntries()) : sec.pages;
      let items = '', lastGroup = null;
      entries.forEach((p) => {
        if (p.group && p.group !== lastGroup) { items += `<div class="nav-group">${esc(p.group)}</div>`; lastGroup = p.group; }
        const pill = statusPill(p.status, true);
        if (p.status === 'planned') { items += `<span class="nav-item is-planned" title="Planned: not written yet">${esc(p.label)}${pill}</span>`; return; }
        const sel = p.path === selected;
        items += `<a class="nav-item${sel ? ' is-selected' : ''}" href="#/${esc(p.path)}"${sel ? ' aria-current="page"' : ''}>${esc(p.label)}${pill}</a>`;
      });
      return `<div class="nav-sec${open ? ' is-open' : ''}" data-sec="${esc(sec.id)}"><button class="nav-sec__head" aria-expanded="${open}">${icon('chevron_right')}<span>${esc(sec.label)}</span></button><div class="nav-sec__body">${items}</div></div>`;
    }).join('');
    const s = $('#sidebar .is-selected');
    if (s) s.scrollIntoView({ block: 'nearest' });
  }

  /* ------------------------------------------------------------------ contents list */
  function buildToc() {
    const toc = $('.toc');
    if (S.io) { S.io.disconnect(); S.io = null; }
    if (!toc) return;
    const hs = $$('.doc h2[id], .doc h3[id]').filter((h) => !h.closest('.example, .dd, .msg'));
    if (hs.length < 2) { toc.innerHTML = ''; return; }
    toc.innerHTML = '<p class="toc__title">Contents</p>' + hs.map((h) => `<a href="#" data-anchor="${h.id}" class="lvl${h.tagName[1]}">${esc(h.textContent.replace(/#$/, '').trim())}</a>`).join('');
    const links = new Map($$('a', toc).map((a) => [a.dataset.anchor, a]));
    S.io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove('is-active'));
        const a = links.get(e.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    hs.forEach((h) => S.io.observe(h));
  }

  /* ------------------------------------------------------------------ search */
  function buildIndex() {
    const idx = [];
    S.site.sections.forEach((sec) => sec.pages.forEach((p) => {
      if (p.status === 'planned') return;
      idx.push({ title: p.label === 'Overview' ? sec.label : p.label, sub: [sec.label, p.blurb].filter(Boolean).join(' · '), kind: 'Page', href: `#/${p.path}` });
    }));
    const plain = (s) => stripLinks(s).replace(/`/g, '');
    S.comps.components.forEach((c) => { if (c.status !== 'planned') idx.push({ title: c.name, sub: `Component · ${plain(c.use)}`, kind: 'Component', href: `#/components/${c.slug}` }); });
    S.tok.colour.groups.forEach((g) => g.tokens.forEach((t) => idx.push({ title: t.name, sub: `${g.name} · ${t.use || ''} · ${t.light} / ${t.dark}`, kind: 'Colour', href: `#/foundations/tokens?s=${slugify(g.name)}` })));
    S.tok.spacing.tokens.forEach((t) => idx.push({ title: t.name, sub: `Spacing · ${t.value} · ${t.where}`, kind: 'Spacing', href: '#/foundations/spacing' }));
    S.tok.type.styles.forEach((t) => idx.push({ title: t.name, sub: `Text style · ${typeSpecAll(t)} · ${t.use}`, kind: 'Type', href: '#/foundations/typography' }));
    S.tok.icons.icons.forEach((n) => idx.push({ title: n, sub: 'Icon · Google Material Symbols', kind: 'Icon', href: '#/foundations/icons' }));
    S.index = idx;
  }
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const scored = [];
    const word = new RegExp(`^${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es)?\\b`);
    S.index.forEach((it) => {
      const t = it.title.toLowerCase(), s = it.sub.toLowerCase();
      let sc = t === q ? 100 : word.test(t) ? 90 : t.startsWith(q) ? 80 : t.includes(q) ? 60 : s.includes(q) ? 30 : 0;
      if (!sc) return;
      if (it.kind === 'Page' || it.kind === 'Component') sc += 6;
      scored.push([sc, it]);
    });
    return scored.sort((a, b) => b[0] - a[0]).slice(0, 14).map((x) => x[1]);
  }
  function runSearch() {
    const q = $('#search-input').value;
    const res = search(q);
    S.sel = 0;
    const box = $('#search-results');
    if (!q.trim()) { box.innerHTML = '<div class="no-results">Search pages, components, colour and spacing tokens, text styles and icons.</div>'; return; }
    box.innerHTML = res.length ? res.map((r, k) => `<a class="result${k === 0 ? ' is-active' : ''}" href="${esc(r.href)}"><span><span class="result__title">${esc(r.title)}</span><br><span class="result__sub">${esc(r.sub)}</span></span><span class="result__kind">${esc(r.kind)}</span></a>`).join('')
      : `<div class="no-results">No results for “${esc(q)}”.</div>`;
  }
  function openSearch() {
    $('#search-overlay').classList.add('is-open');
    const inp = $('#search-input');
    inp.value = '';
    runSearch();
    setTimeout(() => inp.focus(), 0);
  }
  const closeSearch = () => $('#search-overlay').classList.remove('is-open');
  function moveSel(d) {
    const rs = $$('#search-results .result');
    if (!rs.length) return;
    S.sel = (S.sel + d + rs.length) % rs.length;
    rs.forEach((r, k) => r.classList.toggle('is-active', k === S.sel));
    rs[S.sel].scrollIntoView({ block: 'nearest' });
  }

  /* ------------------------------------------------------------------ filters on token and icon pages */
  function filterTokens() {
    const root = $('.doc');
    if (!root || !$('.tok-group', root)) return;
    const q = ($('.tok-search input', root) || {}).value || '';
    const grp = ($('.tok-chips .is-active', root) || {}).dataset?.group || 'All';
    const needle = q.trim().toLowerCase();
    let n = 0;
    $$('.tok-group', root).forEach((sec) => {
      const inGroup = grp === 'All' || sec.dataset.group === grp;
      let vis = 0;
      $$('tbody tr', sec).forEach((tr) => { const ok = inGroup && (!needle || tr.dataset.q.includes(needle)); tr.style.display = ok ? '' : 'none'; if (ok) vis++; });
      sec.style.display = vis ? '' : 'none';
      n += vis;
    });
    const c = $('.tok-count', root);
    if (c) c.textContent = `${n} token${n === 1 ? '' : 's'}`;
  }
  function filterIcons() {
    const root = $('.doc');
    const inp = root && $('.icon-search input', root);
    if (!inp) return;
    const q = inp.value.trim().toLowerCase();
    let n = 0;
    $$('.icon-tile', root).forEach((t) => { const ok = !q || t.dataset.q.includes(q); t.style.display = ok ? '' : 'none'; if (ok) n++; });
    const c = $('.tok-count', root);
    if (c) c.textContent = `${n} icon${n === 1 ? '' : 's'}`;
  }
  function checkSymbolsFont() {
    if (!document.fonts || !document.fonts.load) return;
    document.fonts.load('24px "Material Symbols Outlined"', 'search').then((f) => {
      document.body.classList.toggle('no-symbols', !f || !f.length);
    }).catch(() => document.body.classList.add('no-symbols'));
  }

  /* ------------------------------------------------------------------ misc UI */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 1600);
  }
  async function copyText(text, msg = 'Copied') {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e2) { toast("Couldn't copy"); }
      ta.remove();
    }
  }
  function goAnchor(id, copyLink) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#/${parseHash().path}?s=${encodeURIComponent(id)}`);
    if (copyLink) copyText(location.href, 'Link copied');
  }
  const typing = (e) => /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable;

  function bind() {
    document.addEventListener('click', (e) => {
      const t = e.target;
      const overlay = $('#search-overlay');
      if (t === overlay) { closeSearch(); return; }
      if (t.closest('.result')) { closeSearch(); return; }
      const cp = t.closest('[data-copy]');
      if (cp) { e.preventDefault(); copyText(cp.getAttribute('data-copy'), `Copied “${cp.getAttribute('data-copy')}”`); return; }
      const an = t.closest('[data-anchor]');
      if (an) { e.preventDefault(); goAnchor(an.getAttribute('data-anchor'), an.classList.contains('h-link')); return; }
      const act = t.closest('[data-act]');
      if (act) {
        const ex = act.closest('.example');
        if (act.dataset.act === 'code') {
          const open = ex.classList.toggle('is-open');
          $('span', act).textContent = open ? 'Hide code' : 'Show code';
        } else if (act.dataset.act === 'copy') copyText($('.example__code', ex).textContent, 'Code copied');
        return;
      }
      const head = t.closest('.nav-sec__head');
      if (head) {
        const sec = head.parentElement;
        const open = sec.classList.toggle('is-open');
        head.setAttribute('aria-expanded', String(open));
        if (open) S.open.add(sec.dataset.sec); else S.open.delete(sec.dataset.sec);
        return;
      }
      const chip = t.closest('.tok-chips .ds-chip');
      if (chip) { $$('.tok-chips .ds-chip').forEach((c) => c.classList.toggle('is-active', c === chip)); filterTokens(); return; }
      const th = t.closest('#theme-switch button');
      if (th) { applyTheme(th.dataset.mode); return; }
      if (t.closest('#menu-btn')) {
        if (matchMedia('(max-width: 860px)').matches) document.body.classList.toggle('nav-open');
        else document.body.classList.toggle('nav-hidden');
        return;
      }
      if (t.closest('#search-btn')) { openSearch(); return; }
      if (t.closest('#sidebar .nav-item') && matchMedia('(max-width: 860px)').matches) document.body.classList.remove('nav-open');
    });
    document.addEventListener('keydown', (e) => {
      const open = $('#search-overlay').classList.contains('is-open');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (open) closeSearch(); else openSearch(); return; }
      if (open) {
        if (e.key === 'Escape') { closeSearch(); return; }
        if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); return; }
        if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); return; }
        if (e.key === 'Enter') { const a = $$('#search-results .result')[S.sel]; if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); closeSearch(); } }
        return;
      }
      if (e.key === '/' && !typing(e)) { e.preventDefault(); openSearch(); }
    });
    document.addEventListener('input', (e) => {
      if (e.target.id === 'search-input') runSearch();
      else if (e.target.closest('.icon-search')) filterIcons();
      else if (e.target.closest('.tok-search')) filterTokens();
    });
    window.addEventListener('hashchange', render);
    if (window.matchMedia) {
      const mq = matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => { if (themePref() === 'system') applyTheme('system'); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ------------------------------------------------------------------ render */
  function afterRender(anchor) {
    const main = $('#main');
    hydrateIcons(main);
    buildToc();
    filterTokens();
    if ($('.icon-grid', main)) { filterIcons(); checkSymbolsFont(); }
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) { setTimeout(() => el.scrollIntoView({ block: 'start' }), 40); return; }
    }
    window.scrollTo(0, 0);
  }
  async function render() {
    const id = ++S.renderId;
    const { path, anchor } = parseHash();
    let html, sec = null, sel = path, title = 'Not found';
    try {
      const cm = path.match(/^components\/([^/]+)(?:\/([^/]+))?$/);
      const comp = cm && findComp(cm[1]);
      if (comp) {
        sec = 'components'; sel = `components/${comp.slug}`; title = comp.name;
        html = await compPage(comp, cm[2] || 'examples');
      } else {
        const pg = findPage(path);
        if (pg) {
          sec = pg.section; title = pg.label === 'Overview' ? sectionLabel(pg.section) : pg.label;
          html = await docPage(pg);
        } else {
          // The path comes from the URL, so it is escaped and never parsed as Markdown.
          html = shell({ head: pageHead({ title: 'Page not found' }), body: `<p>There's no page at “${esc(path)}”.</p><p><a href="#/get-started">Go to Get started</a></p>` });
        }
      }
    } catch (err) {
      console.error(err);
      html = shell({ head: pageHead({ title: "Couldn't load this page" }), body: `<p>${esc(err.message)}</p>` });
    }
    if (id !== S.renderId) return;
    // innerHTML is deliberate: pages are rendered from Markdown and JSON in this repository (trusted,
    // reviewed in Git). Anything a visitor controls (URL hash, search text) is escaped with esc().
    $('#main').innerHTML = html;
    renderNav(sec, sel);
    document.title = `${title} · ${S.site.name} ${S.site.title}`;
    afterRender(anchor);
  }

  async function boot() {
    bind();
    applyTheme(themePref());
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
      const k = $('#search-btn kbd');
      if (k) k.textContent = '⌘K';
    }
    try {
      const files = ['site.json', 'components.json', 'tokens/colour.json', 'tokens/spacing.json', 'tokens/type.json', 'tokens/radius.json', 'tokens/elevation.json', 'tokens/icons.json'];
      const [site, comps, colour, spacing, type, radius, elevation, icons] = await Promise.all(files.map((f) => load(`content/${f}`, 'json')));
      S.site = site; S.comps = comps;
      S.tok = { colour, spacing, type, radius, elevation, icons };
      S.tmap = new Map(colour.groups.flatMap((g) => g.tokens.map((t) => [t.name, t])));
      buildTokenCSS();
      buildIndex();
      document.documentElement.classList.remove('loading');
      await render();
    } catch (err) {
      console.error(err);
      document.documentElement.classList.remove('loading');
      $('#main').innerHTML = `<div class="page page--wide"><article class="doc"><h1>Couldn't load the content</h1><p>${esc(err.message)}</p>`
        + '<p>Open the site through a web server, not straight from the disk: run <code>python3 -m http.server</code> in the repository folder and open <code>http://localhost:8000</code>, or use the GitHub Pages address.</p></article></div>';
    }
  }
  boot();
})();
