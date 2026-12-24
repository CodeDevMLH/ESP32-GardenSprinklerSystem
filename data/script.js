// ESP32 Garden Sprinkler System

// MARK: Icons
const ICONS = {
  act_heat: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M12 23c-4.97 0-9-4.03-9-9 0-3.37 1.9-6.4 4.88-7.85.45-.22.99.03 1.09.52.4 2.05 1.58 3.2 2.76 4.38 1.34 1.34 2.77 2.77 2.77 5.45 0 .28.22.5.5.5s.5-.22.5-.5c0-4.09-2.33-6.42-4.14-8.23C9.74 6.65 8.78 5.69 8.35 4.19c-.14-.49.31-.96.81-.88 3.51.58 6.55 2.65 8.16 5.86 1.7 3.39 1.44 7.55-.68 10.66C15.39 21.75 13.75 23 12 23z"/></svg>`,
  act_cool: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22z"/></svg>`,
  act_add: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11 13H6q-.425 0-.712-.288T5 12t.288-.712T6 11h5V6q0-.425.288-.712T12 5t.713.288T13 6v5h5q.425 0 .713.288T19 12t-.288.713T18 13h-5v5q0 .425-.288.713T12 19t-.712-.288T11 18z"/></svg>`,
  act_delete: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M19 4h-3.5l-1-1h-5l-1 1H5v2h14M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6z"/></svg>`,
  act_download: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11.625 15.513q-.175-.063-.325-.213l-3.6-3.6q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L11 12.15V5q0-.425.288-.712T12 4t.713.288T13 5v7.15l1.875-1.875q.3-.3.713-.288t.712.313q.275.3.288.7t-.288.7l-3.6 3.6q-.15.15-.325.213t-.375.062t-.375-.062M6 20q-.825 0-1.412-.587T4 18v-2q0-.425.288-.712T5 15t.713.288T6 16v2h12v-2q0-.425.288-.712T19 15t.713.288T20 16v2q0 .825-.587 1.413T18 20z"/></svg>`,
  act_hide_pw: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M2 5.27L3.28 4L20 20.72L18.73 22l-3.08-3.08c-1.15.38-2.37.58-3.65.58c-5 0-9.27-3.11-11-7.5c.69-1.76 1.79-3.31 3.19-4.54zM12 9a3 3 0 0 1 3 3a3 3 0 0 1-.17 1L11 9.17A3 3 0 0 1 12 9m0-4.5c5 0 9.27 3.11 11 7.5a11.8 11.8 0 0 1-4 5.19l-1.42-1.43A9.86 9.86 0 0 0 20.82 12A9.82 9.82 0 0 0 12 6.5c-1.09 0-2.16.18-3.16.5L7.3 5.47c1.44-.62 3.03-.97 4.7-.97M3.18 12A9.82 9.82 0 0 0 12 17.5c.69 0 1.37-.07 2-.21L11.72 15A3.064 3.064 0 0 1 9 12.28L5.6 8.87c-.99.85-1.82 1.91-2.42 3.13"/></svg>`,
  act_ota: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 4L6.075 7.425L12 10.85l5.925-3.425zM3 15.975v-7.95q0-.55.263-1T4 6.3l7-4.025q.25-.125.488-.2T12 2t.525.075t.475.2L20 6.3q.475.275.738.725t.262 1V11q0 .425-.288.713T20 12t-.712-.288T19 11V9.1l-6.025 3.475q-.475.275-1 .275t-1-.275L5 9.1v6.85l5.5 3.2q.225.125.363.35T11 20q0 .575-.5.863t-1 .012L4 17.7q-.475-.275-.737-.725t-.263-1m11.463 6.563Q13 21.075 13 19t1.463-3.537T18 14t3.538 1.463T23 19t-1.463 3.538T18 24t-3.537-1.463M17.5 20.1l-1.45-1.45q-.15-.15-.35-.15t-.35.15t-.15.35t.15.35l1.95 1.95q.15.15.325.213t.375.062t.375-.062t.325-.213l1.95-1.95q.15-.15.15-.35t-.15-.35t-.35-.15t-.35.15L18.5 20.1v-3.6q0-.2-.15-.35T18 16t-.35.15t-.15.35z"/></svg>`,
  act_refresh: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 20q-3.35 0-5.675-2.325T4 12t2.325-5.675T12 4q1.725 0 3.3.712T18 6.75V5q0-.425.288-.712T19 4t.713.288T20 5v5q0 .425-.288.713T19 11h-5q-.425 0-.712-.288T13 10t.288-.712T14 9h3.2q-.8-1.4-2.187-2.2T12 6Q9.5 6 7.75 7.75T6 12t1.75 4.25T12 18q1.7 0 3.113-.862t2.187-2.313q.2-.35.563-.487t.737-.013q.4.125.575.525t-.025.75q-1.025 2-2.925 3.2T12 20"/></svg>`,
  act_reset: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="m16.325 18.8l-1.15 1.15q-.425.425-1.05.438t-1.075-.438q-.425-.425-.425-1.062t.425-1.063l1.15-1.15q-.1-.275-.15-.575t-.05-.6q0-1.45 1.025-2.475T17.5 12q.225 0 .45.013t.425.087q.275.1.338.413t-.138.512L17.5 14.1q-.275.275-.275.7t.275.7t.7.275t.7-.275l1.075-1.075q.2-.2.512-.138t.413.338q.075.2.088.425t.012.45q0 1.45-1.025 2.475T17.5 19q-.325 0-.612-.05t-.563-.15M12 5Q9.075 5 7.038 7.038T5 12q0 1.8.813 3.3T8 17.75V16q0-.425.288-.712T9 15t.713.288T10 16v4q0 .425-.288.713T9 21H5q-.425 0-.712-.288T4 20t.288-.712T5 19h1.35Q4.8 17.75 3.9 15.938T3 12q0-1.875.713-3.512t1.924-2.85t2.85-1.925T12 3q2.85 0 5.1 1.563t3.25 4.062q.15.4 0 .775t-.55.525t-.788 0t-.537-.55q-.775-1.95-2.513-3.162T12 5"/></svg>`,
  act_restart: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M9.825 20.7q-2.575-.725-4.2-2.837T4 13q0-1.425.475-2.713t1.35-2.362q.275-.3.675-.313t.725.313q.275.275.288.675t-.263.75q-.6.775-.925 1.7T6 13q0 2.025 1.188 3.613t3.062 2.162q.325.1.538.375t.212.6q0 .5-.35.788t-.825.162m4.35 0q-.475.125-.825-.175t-.35-.8q0-.3.213-.575t.537-.375q1.875-.6 3.063-2.175T18 13q0-2.5-1.75-4.25T12 7h-.075l.4.4q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-2.1-2.1q-.15-.15-.212-.325T8.55 6t.063-.375t.212-.325l2.1-2.1q.275-.275.7-.275t.7.275t.275.7t-.275.7l-.4.4H12q3.35 0 5.675 2.325T20 13q0 2.725-1.625 4.85t-4.2 2.85"/></svg>`,
  act_save: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h11.175q.4 0 .763.15t.637.425l2.85 2.85q.275.275.425.638t.15.762V19q0 .825-.587 1.413T19 21zM19 7.85L16.15 5H5v14h14zm-4.875 9.275Q15 16.25 15 15t-.875-2.125T12 12t-2.125.875T9 15t.875 2.125T12 18t2.125-.875M7 10h7q.425 0 .713-.288T15 9V7q0-.425-.288-.712T14 6H7q-.425 0-.712.288T6 7v2q0 .425.288.713T7 10M5 7.85V19V5z"/></svg>`,
  act_pinmap: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 -960 960 960" fill="currentColor"><path d="M200-360h60v-80h100q17 0 28.5-11.5T400-480v-80q0-17-11.5-28.5T360-600H200v240Zm250 0h60v-240h-60v240Zm110 0h50v-140l102 140h48v-240h-50v140L610-600h-50v240ZM260-500v-40h80v40h-80ZM160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm0 0v-480 480Z"/></svg>`,
  act_scan: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11.275 20.275L1.525 10.5q-.3-.3-.45-.7T.95 9t.175-.775t.5-.65q2.05-1.75 4.875-2.663T12 4q2.775 0 5.563.925t4.912 2.75q.3.275.463.613t.187.712t-.112.75t-.413.65q-2.025-2.025-4.75-3.213T12 6q-2.575 0-4.875.813t-4.2 2.262l9.775 9.8q.275.275.275.688t-.275.712q-.3.3-.712.3t-.713-.3M20.9 19.3l-1.875-1.85q-.45.275-.95.413T17 18q-1.7 0-2.85-1.15T13 14t1.15-2.85T17 10t2.85 1.15T21 14q0 .575-.137 1.075t-.413.95L22.3 17.9q.275.275.288.688t-.288.712q-.275.275-.7.275t-.7-.275m-2.475-3.875Q19 14.85 19 14t-.575-1.425T17 12t-1.425.575T15 14t.575 1.425T17 16t1.425-.575M12 19.575"/></svg>`,
  act_show_pw: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0"/></svg>`,
  act_start: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="m10.65 15.75l4.875-3.125q.35-.225.35-.625t-.35-.625L10.65 8.25q-.375-.25-.763-.038t-.387.663v6.25q0 .45.388.663t.762-.038M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"/></svg>`,
  act_stop: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M9 16h6q.425 0 .713-.288T16 15V9q0-.425-.288-.712T15 8H9q-.425 0-.712.288T8 9v6q0 .425.288.713T9 16m3 6q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"/></svg>`,
  act_upload: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M6 20q-.825 0-1.412-.587T4 18v-2q0-.425.288-.712T5 15t.713.288T6 16v2h12v-2q0-.425.288-.712T19 15t.713.288T20 16v2q0 .825-.587 1.413T18 20zm5-12.15L9.125 9.725q-.3.3-.712.288T7.7 9.7q-.275-.3-.288-.7t.288-.7l3.6-3.6q.15-.15.325-.212T12 4.425t.375.063t.325.212l3.6 3.6q.3.3.288.7t-.288.7q-.3.3-.712.313t-.713-.288L13 7.85V15q0 .425-.288.713T12 16t-.712-.288T11 15z"/></svg>`,
  act_webserial: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M20 19V7H4v12zm0-16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-7 14v-2h5v2zm-3.42-4L5.57 9H8.4l3.3 3.3c.39.39.39 1.03 0 1.42L8.42 17H5.59z"/></svg>`,
  chan_action: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.785 6L18 14.215l-2.054 2.054a5.81 5.81 0 1 1-8.215-8.215zM4 20l3.5-3.5M15 4l-3.5 3.5M20 9l-3.5 3.5"/></svg>`,
  chan_pump: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M13.413 14.413Q14 13.825 14 13q0-.575-.238-1.137t-.912-1.613l-.425-.625Q12.275 9.4 12 9.4t-.425.225l-.425.625q-.675 1.05-.913 1.613T10 13q0 .825.588 1.413T12 15t1.413-.587m-5.838 2.012Q5.75 14.6 5.75 12t1.825-4.425T12 5.75t4.425 1.825T18.25 12t-1.825 4.425T12 18.25t-4.425-1.825M21 11h-1.325q-.25-1.95-1.4-3.55T15.325 5H21q0-.425.288-.713T22 4t.713.288T23 5v6q0 .425-.288.713T22 12q-.4 0-.562-.363T21 11M1 19v-6q0-.425.288-.712T2 12t.713.288T3 13h1.325q.25 1.95 1.4 3.55T8.675 19H3q0 .425-.288.713T2 20t-.712-.288T1 19"/></svg>`,
  chan_pump_bolt: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="m11 14.5l-5.925-.75q-.625-.075-.813-.675t.263-1.025l10.225-9.8q.125-.125.3-.187T15.525 2q.5 0 .763.425t.012.875L13 9.5l5.925.75q.625.075.813.675t-.263 1.025L9.25 21.75q-.125.125-.3.188T8.475 22q-.5 0-.763-.425T7.7 20.7zm1.55 1.325l4.025-3.85l-6.725-.85L11.425 8.2l-4 3.85l6.7.825zM12 12"/></svg>`,
  chan_valve: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11 5H8q-.425 0-.712-.288T7 4t.288-.712T8 3h8q.425 0 .713.288T17 4t-.288.713T16 5h-3v2q0 .425-.288.713T12 8t-.712-.288T11 7zM4 20.025v-6.05q0-.425.288-.712T5 12.975t.713.288t.287.712V14h3v-3h-.025q-.425 0-.712-.288T7.974 10t.288-.712T8.975 9h6.05q.425 0 .713.288t.287.712t-.287.713t-.713.287H15v3h3v-.025q0-.425.288-.712t.712-.288t.713.288t.287.712v6.05q0 .425-.288.713t-.712.287t-.712-.287t-.288-.713V20H6v.025q0 .425-.288.713T5 21.024t-.712-.287T4 20.025"/></svg>`,
  config_keyboard: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M4 19q-.825 0-1.412-.587T2 17V7q0-.825.588-1.412T4 5h16q.825 0 1.413.588T22 7v10q0 .825-.587 1.413T20 19zm0-2h16V7H4zm4-1h8v-2H8zm-3-3h2v-2H5zm3 0h2v-2H8zm3 0h2v-2h-2zm3 0h2v-2h-2zm3 0h2v-2h-2zM5 10h2V8H5zm3 0h2V8H8zm3 0h2V8h-2zm3 0h2V8h-2zm3 0h2V8h-2zM4 17V7z"/></svg>`,
  empty_log: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><path d="M0 0h32v32H0z" fill="none"/><g fill="none"><path fill="#7D4533" d="M16.81 30.04V23.4L14.5 22l-2.67 1.4v6.64z"/><path fill="#5092FF" d="M21.65 7H7.84L11 23.61h14.99a1.5 1.5 0 0 0 1.5-1.5v-9.27C27.48 9.61 24.87 7 21.65 7"/><path fill="#3F5FFF" d="M7.84 7C4.61 7 2 9.61 2 12.84v9.27a1.5 1.5 0 0 0 1.5 1.5h8.67a1.5 1.5 0 0 0 1.5-1.5v-9.27C13.67 9.61 11.06 7 7.84 7"/><path fill="#321B41" d="M7.84 8A4.834 4.834 0 0 0 3 12.84v9.27c0 .276.224.49.5.49h1.133l7.89-10.95A4.83 4.83 0 0 0 7.84 8"/><path fill="#F92F60" d="M24.132 2h-5.264c-.475 0-.868.369-.868.816v2.368c0 .447.393.816.869.816h5.262c.476 0 .869-.369.869-.816V2.816c0-.447-.393-.816-.869-.816"/><path fill="#D3D3D3" d="M17.21 2.58c0-.67.54-1.21 1.21-1.21s1.21.54 1.21 1.21v8.904A2.42 2.42 0 0 1 18.42 16a2.42 2.42 0 0 1-1.21-4.516z"/><path fill="#E1D8EC" d="M12.607 12.056h-8.03A.565.565 0 0 0 4 12.61v8.89c0 .308.257.555.577.555h8.093V12.84q0-.402-.063-.784"/><path fill="#CDC4D6" d="M12.623 12.16H4.577a.565.565 0 0 0-.577.556v.572l7.309 4.482a1.33 1.33 0 0 0 1.361.013V12.84q0-.346-.047-.68"/><path fill="#F3EEF8" d="M12.513 11.61H4.577a.565.565 0 0 0-.577.556v.572l7.309 4.482a1.33 1.33 0 0 0 1.361.013V12.84q-.001-.639-.157-1.23m.157 6.173a1.33 1.33 0 0 1-1.361-.013l-.641-.393L4 21.467v.577c0 .302.257.55.577.555h7.697a.5.5 0 0 0 .396-.489z"/></g></svg>`,
  flag_de: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path d="M0 0h36v36H0z" fill="none"/><path fill="#ffcd05" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-4H0z"/><path fill="#ed1f24" d="M0 14h36v9H0z"/><path fill="#141414" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4"/></svg>`,
  flag_en: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path d="M0 0h36v36H0z" fill="none"/><path fill="#00247d" d="M0 9.059V13h5.628zM4.664 31H13v-5.837zM23 25.164V31h8.335zM0 23v3.941L5.63 23zM31.337 5H23v5.837zM36 26.942V23h-5.631zM36 13V9.059L30.371 13zM13 5H4.664L13 10.837z"/><path fill="#cf1b2b" d="m25.14 23l9.712 6.801a4 4 0 0 0 .99-1.749L28.627 23zM13 23h-2.141l-9.711 6.8c.521.53 1.189.909 1.938 1.085L13 23.943zm10-10h2.141l9.711-6.8a4 4 0 0 0-1.937-1.085L23 12.057zm-12.141 0L1.148 6.2a4 4 0 0 0-.991 1.749L7.372 13z"/><path fill="#eee" d="M36 21H21v10h2v-5.836L31.335 31H32a4 4 0 0 0 2.852-1.199L25.14 23h3.487l7.215 5.052c.093-.337.158-.686.158-1.052v-.058L30.369 23H36zM0 21v2h5.63L0 26.941V27c0 1.091.439 2.078 1.148 2.8l9.711-6.8H13v.943l-9.914 6.941c.294.07.598.116.914.116h.664L13 25.163V31h2V21zM36 9a3.98 3.98 0 0 0-1.148-2.8L25.141 13H23v-.943l9.915-6.942A4 4 0 0 0 32 5h-.663L23 10.837V5h-2v10h15v-2h-5.629L36 9.059zM13 5v5.837L4.664 5H4a4 4 0 0 0-2.852 1.2l9.711 6.8H7.372L.157 7.949A4 4 0 0 0 0 9v.059L5.628 13H0v2h15V5z"/><path fill="#cf1b2b" d="M21 15V5h-6v10H0v6h15v10h6V21h15v-6z"/></svg>`,
  flag_fr: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path d="M0 0h36v36H0z" fill="none"/><path fill="#ed2939" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z"/><path fill="#002495" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z"/><path fill="#eee" d="M12 5h12v26H12z"/></svg>`,
  flag_es: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#c60b1e" d="M32 5H4a4 4 0 0 0-4 4v3h36V9a4 4 0 0 0-4-4"/><path fill="#ffc400" d="M0 12h36v12H0z"/><path fill="#c60b1e" d="M0 24v3a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-3H0z"/><path fill="#c60b1e" d="M9 16.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v3c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5z"/></svg>`,
  flag_it: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#009246" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z"/><path fill="#f1f2f1" d="M12 5h12v26H12z"/><path fill="#ce2b37" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z"/></svg>`,
  flag_nl: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#21468b" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-5H0z"/><path fill="#ae1c28" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4"/><path fill="#eee" d="M0 14h36v8H0z"/></svg>`,
  flag_da: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#c8102e" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#eee" d="M10 5h4v26h-4zM0 16h36v4H0z"/></svg>`,
  flag_pl: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#dc143c" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z"/><path fill="#eee" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z"/></svg>`,
  flag_pt: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#006600" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h10V5H4z"/><path fill="#ff0000" d="M32 5H14v26h18a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4z"/><circle fill="#ffcc00" cx="14" cy="18" r="4.5"/><circle fill="#ff0000" cx="14" cy="18" r="3"/><rect fill="#ffffff" x="12.5" y="16.5" width="3" height="3" rx="0.5"/></svg>`,
  flag_sv: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#005293" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#fecb00" d="M10 5h4v26h-4zM0 16h36v4H0z"/></svg>`,
  flag_no: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#ba0c2f" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#ffffff" d="M9 5h6v26H9zM0 15h36v6H0z"/><path fill="#00205b" d="M11 5h2v26h-2zM0 17h36v2H0z"/></svg>`,
  flag_cs: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 36 36"><path fill="#d7141a" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z"/><path fill="#ffffff" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z"/><path fill="#11457e" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4l14-13z"/></svg>`,
  help_circle: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12.838 17.638q.362-.363.362-.888t-.362-.888t-.888-.362t-.887.363t-.363.887t.363.888t.887.362t.888-.363M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m.1-12.3q.625 0 1.088.4t.462 1q0 .55-.337.975t-.763.8q-.575.5-1.012 1.1t-.438 1.35q0 .35.263.588t.612.237q.375 0 .638-.25t.337-.625q.1-.525.45-.937t.75-.788q.575-.55.988-1.2t.412-1.45q0-1.275-1.037-2.087T12.1 6q-.95 0-1.812.4T8.975 7.625q-.175.3-.112.638t.337.512q.35.2.725.125t.625-.425q.275-.375.688-.575t.862-.2"/></svg>`,
  ind_auto_mode: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M10.2 13.7h3.65l.625 1.825q.075.2.263.338t.412.137q.375 0 .588-.312t.087-.663l-2.85-7.55q-.075-.225-.275-.35T12.275 7h-.55q-.225 0-.425.125t-.275.35L8.175 15q-.125.35.088.675t.612.325q.25 0 .438-.137t.262-.363zm.45-1.3l1.3-3.75h.1l1.3 3.75zm-2 7.6H6q-.825 0-1.412-.587T4 18v-2.65L2.075 13.4q-.275-.3-.425-.662T1.5 12t.15-.737t.425-.663L4 8.65V6q0-.825.588-1.412T6 4h2.65l1.95-1.925q.3-.275.663-.425T12 1.5t.738.15t.662.425L15.35 4H18q.825 0 1.413.588T20 6v2.65l1.925 1.95q.275.3.425.663t.15.737t-.15.738t-.425.662L20 15.35V18q0 .825-.587 1.413T18 20h-2.65l-1.95 1.925q-.3.275-.662.425T12 22.5t-.737-.15t-.663-.425zm.85-2l2.5 2.5l2.5-2.5H18v-3.5l2.5-2.5L18 9.5V6h-3.5L12 3.5L9.5 6H6v3.5L3.5 12L6 14.5V18zm2.5-6"/></svg>`,
  ind_auto_mode_plant: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 15q-1.05 0-1.775-.725T9.5 12.5v-.2q-.3.225-.638.338t-.762.112q-1.05 0-1.775-.725T5.6 10.25q0-.75.4-1.35T7.05 8Q6.4 7.7 6 7.1t-.4-1.35q0-1.05.725-1.775T8.1 3.25q.425 0 .763.112T9.5 3.7v-.2q0-1.05.725-1.775T12 1t1.775.725T14.5 3.5v.2q.225-.175.488-.275t.562-.15l-1.325 3.55q-.325-.6-.912-.962T12 5.5q-1.05 0-1.775.725T9.5 8t.725 1.775T12 10.5q.325 0 .6-.075t.55-.2q.075.525.488.9t.987.375h3.45q-.325.575-.887.913t-1.288.337q-.425 0-.763-.112T14.5 12.3v.2q0 1.05-.725 1.775T12 15m4.975-7.3l-.625 1.825q-.075.2-.262.337t-.413.138q-.375 0-.587-.312T15 9.025L17.8 1.5q.1-.225.288-.363T18.5 1h.575q.225 0 .413.138t.287.362l2.875 7.55q.125.35-.075.65T22 10q-.225 0-.425-.137T21.3 9.5l-.625-1.8zm.45-1.3h2.75L18.85 2.65h-.05zM14.45 19.55q1.425-.525 2.5-1.6t1.6-2.5q-1.425.525-2.5 1.6t-1.6 2.5M12 22q-3.5 0-6.037-2.312T3.05 14q-.05-.425.238-.712T4 13.05q3.375.375 5.688 2.913T12 22m-2.45-2.45q-.525-1.425-1.6-2.5t-2.5-1.6q.525 1.425 1.6 2.5t2.5 1.6M12 22q0-3.5 2.313-6.037T20 13.05q.425-.05.713.238t.237.712q-.375 3.375-2.912 5.688T12 22"/></svg>`,
  ind_auto_mode_sparks: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="m19 1l-1.26 2.75L15 5l2.74 1.26L19 9l1.25-2.74L23 5l-2.75-1.25M9 4L6.5 9.5L1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5M19 15l-1.26 2.74L15 19l2.74 1.25L19 23l1.25-2.75L23 19l-2.75-1.26"/></svg>`,
  ind_barometer: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="barometer__barometer"><g id="barometer__Barometer"><circle id="barometer__Housing" cx="64" cy="64" r="40" fill="#334155"/><g id="barometer__Lines"><path id="barometer__Line 1" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="M64 33v9"/><path id="barometer__Line 7" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="m42.08 42.08 6.364 6.364"/><path id="barometer__Line 5" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="m85.92 42.08-6.364 6.364"/><path id="barometer__Line 3" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="M95 64h-9"/><path id="barometer__Line 8" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="m79.556 79.556 6.364 6.364"/><path id="barometer__Line 6" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="M48.444 79.556 42.08 85.92"/><path id="barometer__Line 4" stroke="#64748b" stroke-linecap="round" stroke-width="2" d="M42 64h-9"/></g></g><g id="barometer__Barometer_2"><g id="barometer__Pointer" clip-path="url(#barometer__clip0_2045_48453)"><circle id="barometer__Needle Mount" cx="64" cy="64" r="5" fill="#ef4444" transform="rotate(45 64 64)"/><rect id="barometer__Needle" width="4" height="33" x="79.556" y="45.615" fill="#ef4444" rx="2" transform="rotate(45 79.556 45.615)"/><circle id="barometer__Holder" cx="64" cy="64" r="3" fill="#475569" transform="rotate(45 64 64)"/></g></g></g><defs><clipPath id="barometer__clip0_2045_48453"><rect width="10" height="48" fill="#fff" transform="rotate(45 -13.784 115.22)"/></clipPath></defs></svg>`,
  ind_flow: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" d="M0 0h24v24H0z"/><path fill="currentColor" d="M12 2c-5.33 6.2-8 10.37-8 13.5C4 19.64 7.36 23 12 23s8-3.36 8-7.5C20 12.37 17.33 8.2 12 2zm0 18.5c-3.04 0-5.5-2.46-5.5-5.5 0-2.35 2.05-5.86 5.5-10.15 3.45 4.29 5.5 7.8 5.5 10.15 0 3.04-2.46 5.5-5.5 5.5z"/></svg>`,
  ind_humidity: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="humidity__humidity"><g id="humidity__Raindrop"><path id="humidity__Vector" fill="#2563eb" d="M64.5 34C52.63 52 45 63.25 45 74.175S53.726 94 64.5 94 84 85.125 84 74.175 76.37 51.975 64.5 34"/><path id="humidity__Label" fill="#fff" d="M59.867 73.936q-1.272 1.416-3.552 1.416-2.304 0-3.552-1.44-1.248-1.392-1.248-4.008t1.248-4.008 3.552-1.392 3.552 1.392q1.224 1.416 1.224 4.008 0 2.64-1.224 4.032m.432 8.424h-2.976l11.28-17.808h2.952zm-5.904-12.432q0 3.048 1.92 3.048t1.92-3.048q0-3.024-1.92-3.024t-1.92 3.024m21.84 11.016q-1.248 1.44-3.552 1.44t-3.528-1.44q-1.248-1.392-1.248-4.008t1.248-4.008q1.224-1.392 3.528-1.392t3.552 1.392q1.224 1.416 1.224 4.008 0 2.616-1.224 4.008m-3.552-7.008q-1.92 0-1.92 3.024t1.92 3.024 1.92-3.024-1.92-3.024"/></g></g></svg>`,
  ind_rain_measure: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="raindrop-measure__raindrop-measure"><path id="raindrop-measure__Ruler" stroke="#e5e7eb" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M84 34h8v60h-8m2-30h6m-4 14h4m-4-30h4"/><path id="raindrop-measure__Background" fill="#bfdbfe" d="M64.5 34C52.63 52 45 63.25 45 74.175S53.726 94 64.5 94 84 85.125 84 74.175 76.37 51.975 64.5 34"/><g id="raindrop-measure__Mask group"><mask id="raindrop-measure__mask0_2045_48521" width="39" height="30" x="45" y="64" maskUnits="userSpaceOnUse" style="mask-type:alpha"><rect id="raindrop-measure__Water Level" width="39" height="30" x="45" y="64" fill="#000"/></mask><g mask="url(#raindrop-measure__mask0_2045_48521)"><path id="raindrop-measure__Raindrop" fill="#2563eb" d="M64.5 34C52.63 52 45 63.25 45 74.175S53.726 94 64.5 94 84 85.125 84 74.175 76.37 51.975 64.5 34"/></g></g></g></svg>`,
  ind_rain_risk: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="raindrop__raindrop"><g id="raindrop__Raindrop"><path id="raindrop__Vector" fill="#2563eb" d="M64.5 34C52.63 52 45 63.25 45 74.175S53.726 94 64.5 94 84 85.125 84 74.175 76.37 51.975 64.5 34"/></g></g></svg>`,
  ind_wind: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="wind__wind"><g id="wind__Wind"><path id="wind__Wind Line 1" stroke="#e2e8f0" stroke-linecap="round" stroke-miterlimit="10" stroke-width="4" d="M87.79 40.135c6.186-6.788 17.21-1.73 17.21 7.311C105 53.275 100.522 58 95 58H24"/><path id="wind__Wind Line 1_2" stroke="#e2e8f0" stroke-linecap="round" stroke-miterlimit="10" stroke-width="4" d="M60.128 87.868C66.42 94.518 78 89.872 78 80.556 78 74.726 73.35 70 67.615 70H24"/></g></g></svg>`,
  ind_seasonal_adjust: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 48 48"><path d="M0 0h48v48H0z" fill="none"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M5 8a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v32a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zm31 4L12 36m0-20h8m7 17h8M16 12v8"/></svg>`,
  ind_soil_moisture: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="soil-moisture__soil-moisture" clip-path="url(#soil-moisture__clip0_2045_48570)"><g id="soil-moisture__Soil"><rect id="soil-moisture__Dark Soil" width="54" height="24" x="37" y="68" fill="#5b3d28" rx="9"/><rect id="soil-moisture__Light Soil" width="52" height="16" x="38" y="75" fill="#6d4930" rx="8"/><g id="soil-moisture__Pellets"><path fill="#5b3d28" d="M71 81a1 1 0 1 1-2 0 1 1 0 0 1 2 0M65 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0M53 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0M59 81a1 1 0 1 1-2 0 1 1 0 0 1 2 0M77 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/></g></g><g id="soil-moisture__Raindrop"><path id="soil-moisture__Vector" fill="#2563eb" d="M64 35c-4.87 7.2-8 11.7-8 16.07S59.58 59 64 59s8-3.55 8-7.93-3.13-8.88-8-16.07"/></g></g><defs><clipPath id="soil-moisture__clip0_2045_48570"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  ind_soil_temp: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="soil-temperature__soil-temperature" clip-path="url(#soil-temperature__clip0_2045_48573)"><g id="soil-temperature__Soil"><rect id="soil-temperature__Dark Soil" width="54" height="24" x="37" y="68" fill="#5b3d28" rx="9"/><rect id="soil-temperature__Light Soil" width="52" height="16" x="38" y="75" fill="#6d4930" rx="8"/><g id="soil-temperature__Pellets"><path fill="#5b3d28" d="M71 81a1 1 0 1 1-2 0 1 1 0 0 1 2 0M65 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0M53 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0M59 81a1 1 0 1 1-2 0 1 1 0 0 1 2 0M77 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/></g></g><g id="soil-temperature__Thermometer Mercury"><circle id="soil-temperature__Reservoir" cx="64" cy="56.5" r="4.5" fill="#dc2626"/><rect id="soil-temperature__Value" width="3" height="14.5" x="62.5" y="40" fill="#dc2626" rx="1.5"/></g><g id="soil-temperature__Thermometer Glass"><path id="soil-temperature__Glass" fill="#dbeafe" fill-opacity=".25" stroke="#bfdbfe" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5" d="M64 30.75c.997 0 1.951.385 2.654 1.068a3.59 3.59 0 0 1 1.096 2.572v1.633H64.5a.25.25 0 0 0 0 .5h3.25v3.39H64.5a.25.25 0 1 0 0 .5h3.25v3.39H64.5a.25.25 0 0 0 0 .5h3.25v6.617c0 .082.04.16.108.206a6.74 6.74 0 0 1 2.133 2.393c.503.951.763 2.007.759 3.076v0c0 3.676-3.01 6.655-6.75 6.655s-6.75-2.979-6.75-6.654l.012-.4c.055-.93.31-1.839.75-2.67a6.74 6.74 0 0 1 2.13-2.388.25.25 0 0 0 .108-.206V34.39c0-.963.393-1.889 1.096-2.572A3.8 3.8 0 0 1 64 30.75"/></g></g><defs><clipPath id="soil-temperature__clip0_2045_48573"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  ind_sunset: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="sunset__sunset" clip-path="url(#sunset__clip0_2045_48358)"><g id="sunset__Horizon"><path id="sunset__Horizon_2" stroke="#202939" stroke-linecap="round" stroke-width="4" d="M37 91.986h16.746a6 6 0 0 1 3.95 1.485l4.329 3.787a3 3 0 0 0 3.95 0l4.328-3.787a6 6 0 0 1 3.951-1.485H91"/></g><g id="sunset__Mask group"><mask id="sunset__mask0_2045_48358" width="128" height="83" x="0" y="9" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path id="sunset__Mask" fill="#000" d="M0 9h128v77H73.22a6 6 0 0 0-3.905 1.445L64 92l-5.315-4.555A6 6 0 0 0 54.781 86H0z"/></mask><g mask="url(#sunset__mask0_2045_48358)"><g id="sunset__Sun"><circle id="sunset__Core" cx="64" cy="82" r="20" fill="#f8af18"/><g id="sunset__Rays"><path fill="#f8af18" d="M61 37a3 3 0 1 1 6 0v14a3 3 0 0 1-6 0zM93.699 48.059a3 3 0 1 1 4.242 4.243l-9.9 9.899a3 3 0 1 1-4.242-4.243zM109 79a3 3 0 1 1 0 6H95a3 3 0 1 1 0-6zM97.941 111.698a3 3 0 0 1-4.243 4.243l-9.899-9.899a3 3 0 0 1 4.243-4.243zM61 113a3 3 0 1 1 6 0v14a3 3 0 1 1-6 0zM39.958 101.799a3 3 0 1 1 4.243 4.243l-9.9 9.899a3 3 0 1 1-4.242-4.243zM33 79a3 3 0 1 1 0 6H19a3 3 0 0 1 0-6zM44.201 57.958a3 3 0 1 1-4.243 4.243l-9.9-9.9a3 3 0 1 1 4.243-4.242z"/></g></g></g></g></g><defs><clipPath id="sunset__clip0_2045_48358"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  ind_temp_celsius: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="thermometer-celsius__thermometer-celsius" clip-path="url(#thermometer-celsius__clip0_2045_49295)"><g id="thermometer-celsius__Thermometer Mercury"><circle id="thermometer-celsius__Reservoir" cx="64" cy="83" r="9" fill="#dc2626"/><rect id="thermometer-celsius__Value" width="6" height="29" x="61" y="50" fill="#dc2626" rx="3"/></g><g id="thermometer-celsius__Thermometer Glass"><path id="thermometer-celsius__Glass" fill="#dbeafe" fill-opacity=".25" stroke="#bfdbfe" stroke-linecap="round" stroke-linejoin="round" d="M50.5 83.191a13.05 13.05 0 0 1 1.523-6.14 13.5 13.5 0 0 1 4.261-4.776.5.5 0 0 0 .216-.41V38.778c0-1.926.786-3.776 2.191-5.142A7.62 7.62 0 0 1 64 31.5c1.994 0 3.903.77 5.309 2.137a7.17 7.17 0 0 1 2.191 5.142v3.268H65a.5.5 0 0 0 0 1h6.5v6.78H65a.5.5 0 1 0 0 1h6.5v6.778H65a.5.5 0 0 0 0 1h6.5V71.84a.5.5 0 0 0 .216.411 13.5 13.5 0 0 1 4.266 4.787A13.05 13.05 0 0 1 77.5 83.19v.002C77.5 90.543 71.48 96.5 64 96.5s-13.5-5.957-13.5-13.308z"/><path id="thermometer-celsius__Â°C" fill="#202939" d="M84.768 61.926q-1.026 1.044-2.61 1.044t-2.61-1.044q-1.026-1.026-1.026-2.61 0-1.566 1.026-2.592t2.61-1.026 2.61 1.026 1.026 2.592q0 1.584-1.026 2.61m-3.78-1.404q.468.468 1.17.468.72 0 1.188-.468.45-.45.45-1.206 0-.72-.468-1.17-.45-.468-1.17-.468t-1.17.468q-.45.45-.45 1.17 0 .756.45 1.206m12.203 8.892q-2.718 0-4.446-1.854t-1.728-4.932q0-3.096 1.746-4.914 1.728-1.836 4.446-1.836 2.448 0 3.978 1.296 1.53 1.314 1.782 3.564h-3.276q-.162-1.008-.792-1.548-.612-.54-1.602-.54-1.386 0-2.16 1.044-.756 1.044-.756 2.916 0 1.944.756 3.006.774 1.044 2.16 1.044 2.088 0 2.394-2.25h3.276q-.18 2.358-1.728 3.672-1.584 1.332-4.05 1.332"/></g></g><defs><clipPath id="thermometer-celsius__clip0_2045_49295"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  ind_temperature: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="thermometer__thermometer" clip-path="url(#thermometer__clip0_2045_49286)"><g id="thermometer__Thermometer Mercury"><circle id="thermometer__Reservoir" cx="64" cy="83" r="9" fill="#dc2626"/><rect id="thermometer__Value" width="6" height="29" x="61" y="50" fill="#dc2626" rx="3"/></g><g id="thermometer__Thermometer Glass"><path id="thermometer__Glass" fill="#dbeafe" fill-opacity=".25" stroke="#bfdbfe" stroke-linecap="round" stroke-linejoin="round" d="M50.5 83.191a13.05 13.05 0 0 1 1.523-6.14 13.5 13.5 0 0 1 4.261-4.776.5.5 0 0 0 .216-.41V38.778c0-1.926.786-3.776 2.191-5.142A7.62 7.62 0 0 1 64 31.5c1.993 0 3.903.77 5.309 2.137a7.17 7.17 0 0 1 2.191 5.142v3.268H65a.5.5 0 0 0 0 1h6.5v6.78H65a.5.5 0 1 0 0 1h6.5v6.778H65a.5.5 0 0 0 0 1h6.5V71.84a.5.5 0 0 0 .216.411 13.5 13.5 0 0 1 4.266 4.787A13.05 13.05 0 0 1 77.5 83.19v.002C77.5 90.543 71.48 96.5 64 96.5s-13.5-5.957-13.5-13.308z"/></g></g><defs><clipPath id="thermometer__clip0_2045_49286"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  lock_symbol: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M6 22q-.825 0-1.412-.587T4 20V10q0-.825.588-1.412T6 8h1V6q0-2.075 1.463-3.537T12 1t3.538 1.463T17 6v2h1q.825 0 1.413.588T20 10v10q0 .825-.587 1.413T18 22zm0-2h12V10H6zm7.413-3.588Q14 15.826 14 15t-.587-1.412T12 13t-1.412.588T10 15t.588 1.413T12 17t1.413-.587M9 8h6V6q0-1.25-.875-2.125T12 3t-2.125.875T9 6zM6 20V10z"/></svg>`,
  nav_dashboard: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M6 19h3v-5q0-.425.288-.712T10 13h4q.425 0 .713.288T15 14v5h3v-9l-6-4.5L6 10zm-2 0v-9q0-.475.213-.9t.587-.7l6-4.5q.525-.4 1.2-.4t1.2.4l6 4.5q.375.275.588.7T20 10v9q0 .825-.588 1.413T18 21h-4q-.425 0-.712-.288T13 20v-5h-2v5q0 .425-.288.713T10 21H6q-.825 0-1.412-.587T4 19m8-6.75"/></svg>`,
  nav_hamburger: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z"/></svg>`,
  nav_log: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 21q-3.15 0-5.575-1.912T3.275 14.2q-.1-.375.15-.687t.675-.363q.4-.05.725.15t.45.6q.6 2.25 2.475 3.675T12 19q2.925 0 4.963-2.037T19 12t-2.037-4.962T12 5q-1.725 0-3.225.8T6.25 8H8q.425 0 .713.288T9 9t-.288.713T8 10H4q-.425 0-.712-.288T3 9V5q0-.425.288-.712T4 4t.713.288T5 5v1.35q1.275-1.6 3.113-2.475T12 3q1.875 0 3.513.713t2.85 1.924t1.925 2.85T21 12t-.712 3.513t-1.925 2.85t-2.85 1.925T12 21m1-9.4l2.5 2.5q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-2.8-2.8q-.15-.15-.225-.337T11 11.975V8q0-.425.288-.712T12 7t.713.288T13 8z"/></svg>`,
  nav_schedule: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 12h5v5h-5zm7-9h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 2v2H5V5zM5 19V9h14v10z"/></svg>`,
  nav_settings: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M10.825 22q-.675 0-1.162-.45t-.588-1.1L8.85 18.8q-.325-.125-.612-.3t-.563-.375l-1.55.65q-.625.275-1.25.05t-.975-.8l-1.175-2.05q-.35-.575-.2-1.225t.675-1.075l1.325-1Q4.5 12.5 4.5 12.337v-.675q0-.162.025-.337l-1.325-1Q2.675 9.9 2.525 9.25t.2-1.225L3.9 5.975q.35-.575.975-.8t1.25.05l1.55.65q.275-.2.575-.375t.6-.3l.225-1.65q.1-.65.588-1.1T10.825 2h2.35q.675 0 1.163.45t.587 1.1l.225 1.65q.325.125.613.3t.562.375l1.55-.65q.625-.275 1.25-.05t.975.8l1.175 2.05q.35.575.2 1.225t-.675 1.075l-1.325 1q.025.175.025.338v.674q0 .163-.05.338l1.325 1q.525.425.675 1.075t-.2 1.225l-1.2 2.05q-.35.575-.975.8t-1.25-.05l-1.5-.65q-.275.2-.575.375t-.6.3l-.225 1.65q-.1.65-.587 1.1t-1.163.45zM11 20h1.975l.35-2.65q.775-.2 1.438-.587t1.212-.938l2.475 1.025l.975-1.7l-2.15-1.625q.125-.35.175-.737T17.5 12t-.05-.787t-.175-.738l2.15-1.625l-.975-1.7l-2.475 1.05q-.55-.575-1.212-.962t-1.438-.588L13 4h-1.975l-.35 2.65q-.775.2-1.437.588t-1.213.937L5.55 7.15l-.975 1.7l2.15 1.6q-.125.375-.175.75t-.05.8q0 .4.05.775t.175.75l-2.15 1.625l.975 1.7l2.475-1.05q.55.575 1.213.963t1.437.587zm1.05-4.5q1.45 0 2.475-1.025T15.55 12t-1.025-2.475T12.05 8.5q-1.475 0-2.487 1.025T8.55 12t1.013 2.475T12.05 15.5M12 12"/></svg>`,
  nav_system: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12.713 16.713Q13 16.425 13 16v-4q0-.425-.288-.712T12 11t-.712.288T11 12v4q0 .425.288.713T12 17t.713-.288m0-8Q13 8.425 13 8t-.288-.712T12 7t-.712.288T11 8t.288.713T12 9t.713-.288M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"/></svg>`,
  nav_timer: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M10 3q-.425 0-.712-.288T9 2t.288-.712T10 1h4q.425 0 .713.288T15 2t-.288.713T14 3zm2.713 10.713Q13 13.425 13 13V9q0-.425-.288-.712T12 8t-.712.288T11 9v4q0 .425.288.713T12 14t.713-.288m-4.2 7.576q-1.638-.713-2.863-1.938t-1.937-2.863T3 13t.713-3.488T5.65 6.65t2.863-1.937T12 4q1.55 0 2.975.5t2.675 1.45l.7-.7q.275-.275.7-.275t.7.275t.275.7t-.275.7l-.7.7Q20 8.6 20.5 10.025T21 13q0 1.85-.713 3.488T18.35 19.35t-2.863 1.938T12 22t-3.488-.712m8.438-3.338Q19 15.9 19 13t-2.05-4.95T12 6T7.05 8.05T5 13t2.05 4.95T12 20t4.95-2.05M12 13"/></svg>`,
  nav_webserial: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M20 19V7H4v12zm0-16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-7 14v-2h5v2zm-3.42-4L5.57 9H8.4l3.3 3.3c.39.39.39 1.03 0 1.42L8.42 17H5.59z"/></svg>`,
  status_disabled: `<svg class="status-dot" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#9e9e9e"/></svg>`,
  status_disconnected: `<svg class="status-dot" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#f44336"/></svg>`,
  status_enabled: `<svg class="status-dot" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#4caf50"/></svg>`,
  status_warning: `<svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M2.725 21q-.275 0-.5-.137t-.35-.363t-.137-.488t.137-.512l9.25-16q.15-.25.388-.375T12 3t.488.125t.387.375l9.25 16q.15.25.138.513t-.138.487t-.35.363t-.5.137zm9.988-3.287Q13 17.425 13 17t-.288-.712T12 16t-.712.288T11 17t.288.713T12 18t.713-.288m0-3Q13 14.425 13 14v-3q0-.425-.288-.712T12 10t-.712.288T11 11v3q0 .425.288.713T12 15t.713-.288"/></svg>`,
  status_warning_color: `<svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 28 28"><path d="M0 0h28v28H0z" fill="none"/><g fill="none"><path fill="#212121" d="M11.593 4.17c1.045-1.894 3.768-1.895 4.815 0l9.25 16.75c1.012 1.833-.314 4.08-2.407 4.08H4.757c-2.093 0-3.42-2.246-2.408-4.079z"/><path fill="url(#SVGLZCHacMA)" d="M11.593 4.17c1.045-1.894 3.768-1.895 4.815 0l9.25 16.75c1.012 1.833-.314 4.08-2.407 4.08H4.757c-2.093 0-3.42-2.246-2.408-4.079z"/><path fill="url(#SVGYctZDcfA)" d="M15 20a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-1.75-3.25a.75.75 0 0 0 1.5 0v-6.5a.75.75 0 0 0-1.5 0z"/><defs><linearGradient id="SVGLZCHacMA" x1="5.753" x2="19.714" y1="-.728" y2="27.957" gradientUnits="userSpaceOnUse"><stop stop-color="#ffcd0f"/><stop offset="1" stop-color="#fe8401"/></linearGradient><linearGradient id="SVGYctZDcfA" x1="11.333" x2="17.338" y1="9.5" y2="20.638" gradientUnits="userSpaceOnUse"><stop stop-color="#4a4a4a"/><stop offset="1" stop-color="#242424"/></linearGradient></defs></g></svg>`,
  status_wifi_add: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M18 18h-1q-.425 0-.712-.288T16 17t.288-.712T17 16h1v-1q0-.425.288-.712T19 14t.713.288T20 15v1h1q.425 0 .713.288T22 17t-.288.713T21 18h-1v1q0 .425-.288.713T19 20t-.712-.288T18 19zM7.7 7.688q-2.075.687-3.825 2.037q-.5.4-1.137.388T1.65 9.65q-.425-.425-.425-1.05t.5-1q2.2-1.75 4.825-2.675T12 4t5.45.925T22.275 7.6q.5.375.5 1t-.425 1.05q-.45.45-1.088.463t-1.137-.388q-1.75-1.35-3.825-2.037T12 7t-4.3.688m2.888 11.725Q10 18.825 10 18t.588-1.412T12 16t1.413.588T14 18t-.587 1.413T12 20t-1.412-.587M12 13q-1.025 0-1.987.263t-1.838.787q-.55.35-1.187.325T5.9 13.9q-.425-.425-.413-1.037T6 11.9q1.325-.925 2.85-1.412T12 10q1.7 0 3.288.525t2.937 1.525q-.9.125-1.662.575t-1.338 1.1q-.75-.35-1.562-.537T12 13"/></svg>`,
  status_wifi_lock: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M17.85 20q-.35 0-.6-.25t-.25-.6v-3.3q0-.35.25-.6t.6-.25H18v-1q0-.825.588-1.412T20 12t1.413.588T22 14v1h.15q.35 0 .6.25t.25.6v3.3q0 .35-.25.6t-.6.25zM19 15h2v-1q0-.425-.288-.712T20 13t-.712.288T19 14zm-8.412 4.413Q10 18.825 10 18t.588-1.412T12 16t1.413.588T14 18t-.587 1.413T12 20t-1.412-.587M12 13q-1.025 0-1.987.263t-1.838.787q-.55.35-1.187.325T5.9 13.9q-.425-.425-.413-1.037T6 11.9q1.325-.925 2.85-1.412T12 10q1.275 0 2.475.3t2.325.875q-.6.5-.987 1.163t-.613 1.387q-.75-.35-1.562-.537T12 13M7.7 7.688q-2.075.687-3.825 2.037q-.5.4-1.137.388T1.65 9.65q-.425-.425-.425-1.05t.5-1q2.2-1.75 4.825-2.675T12 4t5.45.925T22.275 7.6q.5.375.5 1t-.425 1.05q-.45.45-1.088.463t-1.137-.388q-1.75-1.35-3.825-2.037T12 7t-4.3.688"/></svg>`,
  status_wifi_unlock: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 7q-2.2 0-4.288.688T3.875 9.724q-.5.4-1.137.388T1.65 9.65q-.425-.425-.425-1.05t.5-1q2.2-1.75 4.838-2.675T12 4q2.825 0 5.45.925T22.275 7.6q.5.375.5 1t-.425 1.05q-.45.45-1.088.463t-1.137-.388q-1.75-1.35-3.825-2.037T12 7m0 6q-1.025 0-1.987.263t-1.838.787q-.55.35-1.187.325T5.9 13.9q-.425-.425-.413-1.037T6 11.9q1.325-.925 2.85-1.412T12 10t3.15.488T18 11.9q.5.35.513.963T18.1 13.9q-.45.45-1.088.475t-1.187-.325q-.875-.525-1.837-.788T12 13m-1.412 6.413Q10 18.825 10 18t.588-1.412T12 16t1.413.588T14 18t-.587 1.413T12 20t-1.412-.587"/></svg>`,
  theme_dark: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="m17.75 4.09l-2.53 1.94l.91 3.06l-2.63-1.81l-2.63 1.81l.91-3.06l-2.53-1.94L12.44 4l1.06-3l1.06 3zm3.5 6.91l-1.64 1.25l.59 1.98l-1.7-1.17l-1.7 1.17l.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85c-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14c.4-.4.82-.76 1.27-1.08c.75-.53 1.93.36 1.85 1.19c-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82c-2.81 3.14-2.7 7.96.31 10.98c3.02 3.01 7.84 3.12 10.98.31"/></svg>`,
  theme_light: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11.288 4.713Q11 4.425 11 4V2q0-.425.288-.712T12 1t.713.288T13 2v2q0 .425-.288.713T12 5t-.712-.288M16.95 7.05q-.275-.275-.275-.687t.275-.713l1.4-1.425q.3-.3.712-.3t.713.3q.275.275.275.7t-.275.7L18.35 7.05q-.275.275-.7.275t-.7-.275M20 13q-.425 0-.713-.288T19 12t.288-.712T20 11h2q.425 0 .713.288T23 12t-.288.713T22 13zm-8.712 9.713Q11 22.425 11 22v-2q0-.425.288-.712T12 19t.713.288T13 20v2q0 .425-.288.713T12 23t-.712-.288M5.65 7.05l-1.425-1.4q-.3-.3-.3-.725t.3-.7q.275-.275.7-.275t.7.275L7.05 5.65q.275.275.275.7t-.275.7q-.3.275-.7.275t-.7-.275m12.7 12.725l-1.4-1.425q-.275-.3-.275-.712t.275-.688t.688-.275t.712.275l1.425 1.4q.3.275.288.7t-.288.725q-.3.3-.725.3t-.7-.3M2 13q-.425 0-.712-.288T1 12t.288-.712T2 11h2q.425 0 .713.288T5 12t-.288.713T4 13zm2.225 6.775q-.275-.275-.275-.7t.275-.7L5.65 16.95q.275-.275.687-.275t.713.275q.3.3.3.713t-.3.712l-1.4 1.4q-.3.3-.725.3t-.7-.3M7.75 16.25Q6 14.5 6 12t1.75-4.25T12 6t4.25 1.75T18 12t-1.75 4.25T12 18t-4.25-1.75m7.075-1.425Q16 13.65 16 12t-1.175-2.825T12 8T9.175 9.175T8 12t1.175 2.825T12 16t2.825-1.175M12 12"/></svg>`,
  theme_system: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M17 3.34A10 10 0 1 1 2 12l.005-.324A10 10 0 0 1 17 3.34M8 5.072A8 8 0 0 0 12.001 20L12 4a8 8 0 0 0-4 1.072"/></svg>`,
  w_clear: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="clear-day__clear-day"><g id="clear-day__Sun"><circle id="clear-day__Core" cx="64" cy="64" r="20" fill="#f8af18"/><g id="clear-day__Rays" class="anim-spin"><path fill="#f8af18" d="M61 19a3 3 0 1 1 6 0v14a3 3 0 0 1-6 0zM93.699 30.059A3 3 0 1 1 97.94 34.3l-9.9 9.9a3 3 0 1 1-4.242-4.243zM109 61a3 3 0 1 1 0 6H95a3 3 0 1 1 0-6zM97.941 93.699a3 3 0 1 1-4.243 4.242l-9.899-9.9a3 3 0 1 1 4.243-4.242zM61 95a3 3 0 1 1 6 0v14a3 3 0 1 1-6 0zM39.958 83.799a3 3 0 1 1 4.243 4.243l-9.9 9.9a3 3 0 1 1-4.242-4.243zM33 61a3 3 0 1 1 0 6H19a3 3 0 0 1 0-6zM44.201 39.958a3 3 0 1 1-4.243 4.243l-9.9-9.9a3 3 0 1 1 4.243-4.242z"/></g></g></g></svg>`,
  w_clear_night: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="clear-night__clear-night"><g id="clear-night__Moon" class="anim-rock"><path id="clear-night__Moon_2" fill="#72b9d5" d="M60.962 32C44.676 33.758 32 47.362 32 63.898 32 81.627 46.567 96 64.536 96 79.682 96 92.373 85.775 96 71.95 74.381 74.266 55.329 53.463 60.962 32"/></g></g></svg>`,
  w_cloudy: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="cloudy__cloudy" clip-path="url(#cloudy__clip0_2045_39565)"><g id="cloudy__Sky"><g id="cloudy__Clouds" class="anim-float"><g id="cloudy__Cloud"><path id="cloudy__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g></g><defs><clipPath id="cloudy__clip0_2045_39565"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_drizzle: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="drizzle__drizzle" clip-path="url(#drizzle__clip0_2045_39620)"><g id="drizzle__Sky"><g id="drizzle__Clouds" class="anim-float"><g id="drizzle__Cloud"><path id="drizzle__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="drizzle__Precipitation"><g id="drizzle__Raindrops"><path id="drizzle__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 87v3"/><path id="drizzle__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 87v3"/><path id="drizzle__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 87v3"/></g></g></g><defs><clipPath id="drizzle__clip0_2045_39620"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_fog: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="mist__mist"><path id="mist__Line 3" class="anim-mist-3" stroke="#d6dfe9" stroke-linecap="round" stroke-miterlimit="10" stroke-width="4" d="M34 50h60"/><path id="mist__Line 2" class="anim-mist-2" stroke="#d6dfe9" stroke-linecap="round" stroke-miterlimit="10" stroke-width="4" d="M34 64h60"/><path id="mist__Line 1" class="anim-mist-1" stroke="#d6dfe9" stroke-linecap="round" stroke-miterlimit="10" stroke-width="4" d="M34 78h60"/></g></svg>`,
  w_hail: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="hail__hail" clip-path="url(#hail__clip0_2045_39653)"><g id="hail__Sky"><g id="hail__Clouds" class="anim-float"><g id="hail__Cloud"><path id="hail__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="hail__Precipitation"><g id="hail__Ice balls"><path id="hail__Ice Ball 1" class="anim-hail anim-delay-0" fill="#86c3db" d="M52 86a3 3 0 1 0 0 5.999A3 3 0 0 0 52 86"/><path id="hail__Ice Ball 2" class="anim-hail anim-delay-4" fill="#86c3db" d="M64 86a3 3 0 1 0 0 5.999A3 3 0 0 0 64 86"/><path id="hail__Ice Ball 3" class="anim-hail anim-delay-3" fill="#86c3db" d="M76 86a3 3 0 1 0 0 5.999A3 3 0 0 0 76 86"/></g></g></g><defs><clipPath id="hail__clip0_2045_39653"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_partly_cloudy: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="partly-cloudy-day__partly-cloudy-day" clip-path="url(#partly-cloudy-day__clip0_2045_39567)"><g id="partly-cloudy-day__Sky"><g id="partly-cloudy-day__Mask group"><mask id="partly-cloudy-day__mask0_2045_39567" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="partly-cloudy-day__Cloud Mask" class="anim-float"><path id="partly-cloudy-day__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#partly-cloudy-day__mask0_2045_39567)"><g id="partly-cloudy-day__Sun"><circle id="partly-cloudy-day__Core" cx="39" cy="51" r="9" fill="#f8af18"/><g id="partly-cloudy-day__Rays" class="anim-spin-pc"><path fill="#f8af18" d="M37.688 31.313a1.312 1.312 0 1 1 2.624 0v6.125a1.312 1.312 0 1 1-2.624 0zM51.993 36.15a1.312 1.312 0 1 1 1.856 1.857l-4.33 4.33a1.312 1.312 0 1 1-1.857-1.855zM58.688 49.688a1.312 1.312 0 1 1 0 2.624h-6.126a1.312 1.312 0 1 1 0-2.624zM53.85 63.993a1.312 1.312 0 1 1-1.857 1.856l-4.33-4.33a1.312 1.312 0 1 1 1.855-1.857zM37.688 64.563a1.312 1.312 0 1 1 2.624 0v6.124a1.312 1.312 0 1 1-2.624 0zM28.482 59.662a1.312 1.312 0 1 1 1.856 1.856l-4.331 4.331a1.312 1.312 0 1 1-1.856-1.856zM25.438 49.688a1.312 1.312 0 1 1 0 2.624h-6.125a1.312 1.312 0 1 1 0-2.624zM30.338 40.482a1.312 1.312 0 1 1-1.856 1.856l-4.331-4.331a1.312 1.312 0 1 1 1.856-1.856z"/></g></g></g></g><g id="partly-cloudy-day__Clouds" class="anim-float"><g id="partly-cloudy-day__Cloud"><path id="partly-cloudy-day__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g></g><defs><clipPath id="partly-cloudy-day__clip0_2045_39567"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_partly_cloudy_night: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="partly-cloudy-night__partly-cloudy-night" clip-path="url(#partly-cloudy-night__clip0_2045_39569)"><g id="partly-cloudy-night__Sky"><g id="partly-cloudy-night__Mask group"><mask id="partly-cloudy-night__mask0_2045_39569" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="partly-cloudy-night__Cloud Mask" class="anim-float"><path id="partly-cloudy-night__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#partly-cloudy-night__mask0_2045_39569)"><g id="partly-cloudy-night__Moon" class="anim-rock-pcn"><path id="partly-cloudy-night__Moon_2" fill="#72b9d5" d="M35.766 34C29.15 34.714 24 40.241 24 46.959 24 54.16 29.918 60 37.218 60 43.37 60 48.527 55.846 50 50.23c-8.783.941-16.523-7.51-14.234-16.23"/></g></g></g><g id="partly-cloudy-night__Clouds" class="anim-float"><g id="partly-cloudy-night__Cloud"><path id="partly-cloudy-night__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g></g><defs><clipPath id="partly-cloudy-night__clip0_2045_39569"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_rain: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="rain__rain" clip-path="url(#rain__clip0_2045_39587)"><g id="rain__Sky"><g id="rain__Clouds" class="anim-float"><g id="rain__Cloud"><path id="rain__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="rain__Precipitation"><g id="rain__Raindrops"><path id="rain__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 83v12"/><path id="rain__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 83v12"/><path id="rain__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 83v12"/></g></g></g><defs><clipPath id="rain__clip0_2045_39587"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_rain_showers: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="partly-cloudy-day-drizzle__partly-cloudy-day-drizzle" clip-path="url(#partly-cloudy-day-drizzle__clip0_2045_39623)"><g id="partly-cloudy-day-drizzle__Sky"><g id="partly-cloudy-day-drizzle__Mask group"><mask id="partly-cloudy-day-drizzle__mask0_2045_39623" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="partly-cloudy-day-drizzle__Cloud Mask" class="anim-float"><path id="partly-cloudy-day-drizzle__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#partly-cloudy-day-drizzle__mask0_2045_39623)"><g id="partly-cloudy-day-drizzle__Sun"><circle id="partly-cloudy-day-drizzle__Core" cx="39" cy="51" r="9" fill="#f8af18"/><g id="partly-cloudy-day-drizzle__Rays" class="anim-spin-pc"><path fill="#f8af18" d="M37.688 31.313a1.312 1.312 0 1 1 2.624 0v6.125a1.312 1.312 0 1 1-2.624 0zM51.993 36.15a1.312 1.312 0 1 1 1.856 1.857l-4.33 4.33a1.312 1.312 0 1 1-1.857-1.855zM58.688 49.688a1.312 1.312 0 1 1 0 2.624h-6.126a1.312 1.312 0 1 1 0-2.624zM53.85 63.993a1.312 1.312 0 1 1-1.857 1.856l-4.33-4.33a1.312 1.312 0 1 1 1.855-1.857zM37.688 64.563a1.312 1.312 0 1 1 2.624 0v6.124a1.312 1.312 0 1 1-2.624 0zM28.482 59.662a1.312 1.312 0 1 1 1.856 1.856l-4.331 4.331a1.312 1.312 0 1 1-1.856-1.856zM25.438 49.688a1.312 1.312 0 1 1 0 2.624h-6.125a1.312 1.312 0 1 1 0-2.624zM30.338 40.482a1.312 1.312 0 1 1-1.856 1.856l-4.331-4.331a1.312 1.312 0 1 1 1.856-1.856z"/></g></g></g></g><g id="partly-cloudy-day-drizzle__Clouds" class="anim-float"><g id="partly-cloudy-day-drizzle__Cloud"><path id="partly-cloudy-day-drizzle__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="partly-cloudy-day-drizzle__Precipitation"><g id="partly-cloudy-day-drizzle__Raindrops"><path id="partly-cloudy-day-drizzle__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 87v3"/><path id="partly-cloudy-day-drizzle__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 87v3"/><path id="partly-cloudy-day-drizzle__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 87v3"/></g></g></g><defs><clipPath id="partly-cloudy-day-drizzle__clip0_2045_39623"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_rain_showers_night: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="partly-cloudy-night-drizzle__partly-cloudy-night-drizzle" clip-path="url(#partly-cloudy-night-drizzle__clip0_2045_39626)"><g id="partly-cloudy-night-drizzle__Sky"><g id="partly-cloudy-night-drizzle__Mask group"><mask id="partly-cloudy-night-drizzle__mask0_2045_39626" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="partly-cloudy-night-drizzle__Cloud Mask" class="anim-float"><path id="partly-cloudy-night-drizzle__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#partly-cloudy-night-drizzle__mask0_2045_39626)"><g id="partly-cloudy-night-drizzle__Moon" class="anim-rock-pcn"><path id="partly-cloudy-night-drizzle__Moon_2" fill="#72b9d5" d="M35.766 34C29.15 34.714 24 40.241 24 46.959 24 54.16 29.918 60 37.218 60 43.37 60 48.527 55.846 50 50.23c-8.783.941-16.523-7.51-14.234-16.23"/></g></g></g><g id="partly-cloudy-night-drizzle__Clouds" class="anim-float"><g id="partly-cloudy-night-drizzle__Cloud"><path id="partly-cloudy-night-drizzle__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="partly-cloudy-night-drizzle__Precipitation"><g id="partly-cloudy-night-drizzle__Raindrops"><path id="partly-cloudy-night-drizzle__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 87v3"/><path id="partly-cloudy-night-drizzle__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 87v3"/><path id="partly-cloudy-night-drizzle__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 87v3"/></g></g></g><defs><clipPath id="partly-cloudy-night-drizzle__clip0_2045_39626"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_sleet: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="sleet__sleet" clip-path="url(#sleet__clip0_2045_39719)"><g id="sleet__Sky"><g id="sleet__Clouds" class="anim-float"><g id="sleet__Cloud"><path id="sleet__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="sleet__Precipitation"><g id="sleet__Snowflakes"><path id="sleet__Snowflake 1" class="anim-snowflake anim-delay-5" fill="#86c3db" d="m52.578 90.366-1.205-.689a2.9 2.9 0 0 0-.002-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 48.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/><path id="sleet__Snowflake 2" class="anim-snowflake anim-delay-1" fill="#86c3db" d="m67.578 90.366-1.204-.689a2.9 2.9 0 0 0-.003-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 63.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/><path id="sleet__Snowflake 3" class="anim-snowflake anim-delay-5" fill="#86c3db" d="m82.578 90.366-1.204-.689a2.9 2.9 0 0 0-.003-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 78.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/></g><g id="sleet__Raindrops"><path id="sleet__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 88v3"/><path id="sleet__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 88v3"/><path id="sleet__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 88v3"/></g></g></g><defs><clipPath id="sleet__clip0_2045_39719"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_snow: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="snow__snow" clip-path="url(#snow__clip0_2045_39686)"><g id="snow__Sky"><g id="snow__Clouds" class="anim-float"><g id="snow__Cloud"><path id="snow__Cloud_2" fill="#e6effc" d="M90.389 63.086c2.295-9.204-2.648-18.95-11.38-22.604-8.744-3.658-19.181-.344-24.172 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.957 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.045 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.611-12.942"/></g></g></g><g id="snow__Precipitation"><g id="snow__Snowflakes"><path id="snow__Snowflake 1" class="anim-snowflake anim-delay-5" fill="#86c3db" d="m52.578 90.366-1.205-.689a2.9 2.9 0 0 0-.002-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 48.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/><path id="snow__Snowflake 2" class="anim-snowflake anim-delay-1" fill="#86c3db" d="m67.578 90.366-1.204-.689a2.9 2.9 0 0 0-.003-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 63.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/><path id="snow__Snowflake 3" class="anim-snowflake anim-delay-5" fill="#86c3db" d="m82.578 90.366-1.204-.689a2.9 2.9 0 0 0-.003-1.353l1.207-.69a.83.83 0 0 0 .309-1.141.85.85 0 0 0-1.153-.306l-1.206.69a2.9 2.9 0 0 0-1.184-.677v-1.38A.85.85 0 0 0 78.5 84a.843.843 0 0 0-.844.82v1.38a2.96 2.96 0 0 0-1.185.674l-1.205-.689a.848.848 0 0 0-1.259.616.83.83 0 0 0 .415.832l1.204.689c-.106.445-.105.909.003 1.353l-1.207.69a.83.83 0 0 0-.415.832.83.83 0 0 0 .62.7.85.85 0 0 0 .64-.084l1.205-.69c.334.318.74.55 1.184.675v1.382a.85.85 0 0 0 .844.82.843.843 0 0 0 .844-.82v-1.383c.441-.129.847-.36 1.184-.673l1.206.69a.847.847 0 0 0 1.259-.616.83.83 0 0 0-.415-.832m-4.712-.28a1.24 1.24 0 0 1-.622-1.25 1.25 1.25 0 0 1 .93-1.048 1.27 1.27 0 0 1 1.329.445 1.25 1.25 0 0 1 .093 1.393 1.28 1.28 0 0 1-1.73.46"/></g></g></g><defs><clipPath id="snow__clip0_2045_39686"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_thunderstorm: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="thunderstorms-extreme__thunderstorms-extreme" clip-path="url(#thunderstorms-extreme__clip0_2045_39869)"><g id="thunderstorms-extreme__Sky"><g id="thunderstorms-extreme__Clouds" class="anim-float" clip-path="url(#thunderstorms-extreme__clip1_2045_39869)"><g id="thunderstorms-extreme__Mask group"><mask id="thunderstorms-extreme__mask0_2045_39869" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="thunderstorms-extreme__Cloud Mask"><path id="thunderstorms-extreme__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#thunderstorms-extreme__mask0_2045_39869)"><g id="thunderstorms-extreme__Secondary Cloud" class="anim-float-sub"><path id="thunderstorms-extreme__Cloud" fill="#b0bccd" d="M101.194 55.562c1.173-4.512-1.434-9.14-5.69-10.849-4.312-1.732-9.543-.239-12.085 3.71-2.154-1.243-4.923-1.173-7.007.186-2.031 1.325-3.169 3.763-2.737 6.17-3.375.612-5.987 3.69-5.644 7.177.344 3.495 3.509 6.045 6.946 6.044 8.836 0 17.674-.007 26.511 0 3.423 0 6.512-2.715 6.512-6.226 0-3.631-3.279-6.36-6.806-6.212"/></g></g></g></g><g id="thunderstorms-extreme__Cloud_2" class="anim-float"><path id="thunderstorms-extreme__Cloud_3" fill="#7c8ca2" d="M90.388 63.086c2.296-9.204-2.647-18.95-11.38-22.604-8.743-3.658-19.18-.344-24.171 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.958 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.044 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.612-12.942"/></g></g></g><g id="thunderstorms-extreme__Lightning"><path id="thunderstorms-extreme__Lightning Bolt" class="anim-lightning" fill="#f6a823" d="m60 68-8 22.91h8L56 110l20-26.727H64L72 68z"/></g></g><defs><clipPath id="thunderstorms-extreme__clip0_2045_39869"><rect width="128" height="128" fill="#fff"/></clipPath><clipPath id="thunderstorms-extreme__clip1_2045_39869"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_thunderstorm_rain: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="thunderstorms-extreme-rain__thunderstorms-extreme-rain" clip-path="url(#thunderstorms-extreme-rain__clip0_2045_39908)"><g id="thunderstorms-extreme-rain__Sky"><g id="thunderstorms-extreme-rain__Clouds" class="anim-float" clip-path="url(#thunderstorms-extreme-rain__clip1_2045_39908)"><g id="thunderstorms-extreme-rain__Mask group"><mask id="thunderstorms-extreme-rain__mask0_2045_39908" width="128" height="128" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><g id="thunderstorms-extreme-rain__Cloud Mask"><path id="thunderstorms-extreme-rain__Subtract" fill="#000" fill-rule="evenodd" d="M128 0H0v128h128zM37.952 93h53.023c9.252 0 17.023-7.647 17.023-16.972 0-8.006-5.693-14.678-13.073-16.477.437-9.65-5.25-18.942-14.374-22.759-9.444-3.95-20.485-1.18-27.02 6.446-4.96-1.642-10.55-.942-14.957 2.053-4.428 3.009-7.143 7.99-7.39 13.247-7.12 2.925-11.856 10.313-11.106 18.246.864 9.145 8.75 16.218 17.874 16.216" clip-rule="evenodd"/></g></mask><g mask="url(#thunderstorms-extreme-rain__mask0_2045_39908)"><g id="thunderstorms-extreme-rain__Secondary Cloud" class="anim-float-sub"><path id="thunderstorms-extreme-rain__Cloud" fill="#b0bccd" d="M101.194 55.562c1.173-4.512-1.434-9.14-5.69-10.849-4.312-1.732-9.543-.239-12.085 3.71-2.154-1.243-4.923-1.173-7.007.186-2.031 1.325-3.169 3.763-2.737 6.17-3.375.612-5.987 3.69-5.644 7.177.344 3.495 3.509 6.045 6.946 6.044 8.836 0 17.674-.007 26.511 0 3.423 0 6.512-2.715 6.512-6.226 0-3.631-3.279-6.36-6.806-6.212"/></g></g></g></g><g id="thunderstorms-extreme-rain__Cloud_2" class="anim-float"><path id="thunderstorms-extreme-rain__Cloud_3" fill="#7c8ca2" d="M90.388 63.086c2.296-9.204-2.647-18.95-11.38-22.604-8.743-3.658-19.18-.344-24.171 7.73-4.3-2.587-9.862-2.434-14.013.387-4.14 2.814-6.324 7.915-5.474 12.855-6.958 1.315-11.957 7.885-11.289 14.954S30.871 89.002 37.953 89h53.024C98.044 89 104 83.119 104 76.028c0-7.327-6.323-13.26-13.612-12.942"/></g></g></g><g id="thunderstorms-extreme-rain__Precipitation"><g id="thunderstorms-extreme-rain__Raindrops"><path id="thunderstorms-extreme-rain__Raindrop 1" class="anim-drop anim-delay-0" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M52 83v12"/><path id="thunderstorms-extreme-rain__Raindrop 2" class="anim-drop anim-delay-2" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M64 83v12"/><path id="thunderstorms-extreme-rain__Raindrop 3" class="anim-drop anim-delay-1" stroke="#0a5ad4" stroke-linecap="round" stroke-width="4" d="M76 83v12"/></g></g><g id="thunderstorms-extreme-rain__Lightning"><path id="thunderstorms-extreme-rain__Lightning Bolt" class="anim-lightning" fill="#f6a823" d="m60 68-8 22.91h8L56 110l20-26.727H64L72 68z"/></g></g><defs><clipPath id="thunderstorms-extreme-rain__clip0_2045_39908"><rect width="128" height="128" fill="#fff"/></clipPath><clipPath id="thunderstorms-extreme-rain__clip1_2045_39908"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  w_unknown: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 128 128"><g id="not-available__not-available" clip-path="url(#not-available__clip0_2045_48541)"><g id="not-available__Text" clip-path="url(#not-available__clip1_2045_48541)"><path id="not-available__Text_2" fill="#202939" d="M46.853 66.166V52.504h6.072V76h-6.17l-8.152-13.596V76h-6.105V52.504h6.105zM61.94 76h-5.94l9.768-23.496h5.94zm34.951 0h-6.5l-1.32-4.026h-7.92L79.83 76H73.36l8.58-23.496h6.501zm-13.2-11.748-1.056 3.201h4.983l-1.056-3.201-1.452-4.917z"/></g></g><defs><clipPath id="not-available__clip0_2045_48541"><rect width="128" height="128" fill="#fff"/></clipPath><clipPath id="not-available__clip1_2045_48541"><rect width="128" height="128" fill="#fff"/></clipPath></defs></svg>`,
  sys_github: `<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"/></svg>`,
  sys_code: `<svg xmlns="http://www.w3.org/2000/svg" width="2.2em" height="2.2em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M4.825 12.025L8.7 15.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-4.6-4.6q-.15-.15-.213-.325T2.426 12t.063-.375t.212-.325l4.6-4.6q.3-.3.713-.3t.712.3t.3.713t-.3.712zm14.35-.05L15.3 8.1q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.6 4.6q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.6 4.6q-.3.3-.7.288t-.7-.313t-.3-.712t.3-.713z"/></svg>`,
  sys_license: `<svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M9.875 12.125Q9 11.25 9 10t.875-2.125T12 7t2.125.875T15 10t-.875 2.125T12 13t-2.125-.875M12 21l-4.675 1.55q-.5.175-.913-.125t-.412-.8v-6.35q-.95-1.05-1.475-2.4T4 10q0-3.35 2.325-5.675T12 2t5.675 2.325T20 10q0 1.525-.525 2.875T18 15.275v6.35q0 .5-.413.8t-.912.125zm4.25-6.75Q18 12.5 18 10t-1.75-4.25T12 4T7.75 5.75T6 10t1.75 4.25T12 16t4.25-1.75M8 20.025L12 19l4 1.025v-3.1q-.875.5-1.888.788T12 18t-2.113-.288T8 16.926zm4-1.55"/></svg>`,
  sys_confirm: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /> <path fill="currentColor" d="m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z" /></svg>`,
  sys_refresh_confirm: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M7 5.775q-1.375 1.1-2.187 2.713T4 12q0 2.875 1.75 5.013t4.425 2.762q.375.1.6.438t.225.737t-.275.675t-.625.2q-3.5-.65-5.8-3.387T2 12q0-2.275.913-4.2T5.4 4.5H4q-.425 0-.712-.288T3 3.5t.288-.712T4 2.5h4q.425 0 .713.288T9 3.5v4q0 .425-.288.713T8 8.5t-.712-.288T7 7.5zm3.575 8L15.55 8.8q.3-.3.7-.288t.7.313q.275.3.288.7t-.288.7L11.275 15.9q-.3.3-.7.3t-.7-.3L7.05 13.05q-.275-.275-.287-.687t.287-.713q.275-.275.7-.275t.7.275zM18.6 19.5H20q.425 0 .713.288T21 20.5t-.288.713T20 21.5h-4q-.425 0-.712-.288T15 20.5v-4q0-.425.288-.712T16 15.5t.713.288t.287.712v1.725q1.375-1.125 2.188-2.725T20 12q0-2.875-1.75-5.012t-4.425-2.763q-.375-.1-.6-.437T13 3.05t.275-.675t.625-.2q3.5.65 5.8 3.388T22 12q0 2.275-.913 4.2T18.6 19.5" /></svg>`,
  sys_calibrate: `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M8.1 21.213q-1.825-.788-3.175-2.138T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22t-3.9-.788M12 20q3.35 0 5.675-2.325T20 12q0-1.6-.612-3.062T17.65 6.35l-11.3 11.3q1.125 1.125 2.588 1.738T12 20m.75-4q-.325 0-.537-.213T12 15.25t.213-.537t.537-.213h3.5q.325 0 .538.213t.212.537t-.213.538t-.537.212zM8 9.5v1.25q0 .325.213.538t.537.212t.538-.213t.212-.537V9.5h1.25q.325 0 .538-.213t.212-.537t-.213-.537T10.75 8H9.5V6.75q0-.325-.213-.537T8.75 6t-.537.213T8 6.75V8H6.75q-.325 0-.537.213T6 8.75t.213.538t.537.212z" /></svg>`,

};
// MARK: i18n
const T = {
  // MARK: german
  de: {
    dashboard: "Dashboard", timer: "Timer", schedule: "Zeitplan",
    settings: "Einstellungen", system: "System", emergency: "NOT-AUS",
    emergencyRelease: "Not-Aus aufheben", temperature: "Temperatur",
    humidity: "Luftfeuchte", soilMoisture: "Bodenfeuchtigkeit",
    rainPast: "Niederschlag", rainForecast: "Vorhersage",
    channels: "Kanäle", sensors: "Sensoren", network: "Netzwerk",
    weather: "Wetter", logic: "Logik", automation: "Automatisierung", mqtt: "MQTT",
    on: "AN", off: "AUS", save: "Speichern", cancel: "Abbrechen", close: "Schließen",
    pinmap: "Pinbelegung", pinMapTitle: "GPIO-Pinbelegungsplan ESP32-WROOM",
    pinMapType: "Typ", pinMapStatus: "Status / Belegung",
    pinMapUnused: "Keine Pins belegt",
    start: "Start", stop: "Stop", duration: "Dauer", min: "Minuten",
    enabled: "Aktiviert", disabled: "Deaktiviert", name: "Name",
    type: "Typ", valve: "Ventil", pump: "Pumpe", action: "Aktion",
    relayPin: "Relais-Pin", buttonPin: "Button-Pin", ledPin: "LED-Pin",
    maxRunTime: "Max. Laufzeit (Minuten)", pumpAssignment: "Pumpen-Zuordnung",
    none: "Keine", addChannel: "Kanal hinzufügen",
    removeChannel: "Kanal entfernen", saved: "Gespeichert!",
    channelLabel: "Kanal", sensorLabel: "Sensor", maxNineChannels: "Maximum 9 Kanäle",
    maxSixSensors: "Maximum 6 Sensoren", minOneChannel: "Mindestens 1 Kanal",
    tipSensorEnabled: "Wenn deaktiviert, liefert dieser Sensor keine Messwerte und wird bei Steuerungsentscheidungen ignoriert.",
    reloadTitleUpdate: "Bitte Seite neu laden für Titel-Update",
    espTime: "ESP Zeit:",
    error: "Fehler", timerSettings: "Timer-Einstellungen",
    scheduleTime: "Startzeit", selectChannels: "Kanäle auswählen",
    startNow: "Jetzt starten", stopAll: "Alle stoppen",
    monday: "Montag", tuesday: "Dienstag", wednesday: "Mittwoch",
    thursday: "Donnerstag", friday: "Freitag", saturday: "Samstag",
    sunday: "Sonntag", mon: "Mo", tue: "Di", wed: "Mi", thu: "Do",
    fri: "Fr", sat: "Sa", sun: "So", active: "Aktiv", time: "Zeit",
    hostname: "Hostname", ntpServer: "NTP-Server", timezone: "Zeitzone",
    offlineMode: "Offline-Modus", tipOfflineMode: "Verhindert WLAN-Verbindungsversuche beim Booten und startet den Access Point dauerhaft für die lokale Steuerung.",
    syncTime: "Systemzeit synchronisieren", syncTimeBtn: "Jetzt synchronisieren", syncTimeTip: "Gleicht die Uhrzeit des ESP32 mit der Systemzeit deines Browsers/Geräts oder NTP-Server ab.",
    timeSyncedNtp: "Uhrzeit erfolgreich mit NTP-Server synchronisiert!", timeSyncedManual: "Uhrzeit erfolgreich mit Browser-Zeit synchronisiert!",
    ssid: "SSID", password: "Passwort", connect: "Verbinden",
    scanNetworks: "Netzwerke suchen", weatherService: "Wetterdienst",
    lastWeatherUpdate: "Zuletzt aktualisiert",
    windSpeed: "Windgeschwindigkeit",
    soilMoistureSim: "Bodenfeuchte (sim.)",
    soilTempSim: "Bodentemp. (sim.)",
    apiKey: "API-Key", latitude: "Breitengrad", longitude: "Längengrad",
    durationPast: "Vergangene Stunden", durationForecast: "Vorhersage Stunden",
    autoMode: "Auto-Modus", considerRain: "Niederschlag berücksichtigen",
    considerForecast: "Vorhersage berücksichtigen",
    precipitationThreshold: "Niederschlagsschwelle (mm)",
    forecastThreshold: "Vorhersage-Schwelle (mm)",
    considerSunset: "Dämmerung berücksichtigen",
    mqttEnabled: "MQTT aktiviert", mqttServer: "Broker", mqttPort: "Port",
    mqttUser: "Benutzer", mqttPassword: "Passwort",
    mqttTopic: "Topic-Prefix", mqttHA: "Home Assistant Discovery",
    mqttConnected: "Verbunden", mqttDisconnected: "Nicht verbunden", notConnected: "Nicht verbunden",
    restart: "Neustart", reset: "Werksreset", downloadConfig: "Config herunterladen",
    uploadConfig: "Config hochladen", resetConfirm: "Wirklich alle Einstellungen zurücksetzen?",
    restartConfirm: "ESP32 neu starten?", confirm: "Bestätigen",
    version: "Version", ip: "IP-Adresse", gateway: "Gateway", subnet: "Subnetzmaske", macAddr: "MAC-Adresse", chipModel: "Chip-Modell",
    uptime: "Laufzeit", freeHeap: "Freier RAM", minFreeHeap: "Min. freier RAM", flashSize: "Flash",
    cpuTemp: "CPU-Temperatur", maxAllocHeap: "Größter freier Block", flashSpeed: "Flash-Takt",
    flashMode: "Flash-Modus", resetReasonLabel: "Letzter Start-Grund",
    rr_poweron: "Einschalten", rr_ext: "Reset-Knopf", rr_sw: "Software-Neustart",
    rr_panic: "Software-Absturz (Panic)", rr_wdt: "Watchdog-Timeout",
    rr_deepsleep: "Aufwachen aus Deep Sleep", rr_brownout: "Spannungseinbruch (Brownout)",
    rr_unknown: "Unbekannt",
    cpuFreq: "CPU-Frequenz", filesystem: "Dateisystem",
    sensorType: "Sensor-Typ", dataPin: "Daten-Pin", powerPin: "Power-Pin",
    i2cAddress: "I²C-Adresse", addSensor: "Sensor hinzufügen",
    removeSensor: "Sensor entfernen", available: "Verfügbar",
    unavailable: "Nicht verfügbar", rebootRecommended: "Neustart empfohlen",
    emergencyActive: "NOT-AUS AKTIV", wateringActive: "Bewässerung aktiv",
    noSensors: "Keine Sensoren konfiguriert",
    refreshWeather: "Wetter aktualisieren", webserial: "WebSerial",
    pinWarning: "Pin-Warnung", pinInUse: "Pin bereits belegt",
    wifiConnected: "WLAN verbunden", signal: "Signal", wifi: "WLAN",
    log: "Verlauf", noLogEntries: "Noch keine Bewässerungsvorgänge aufgezeichnet.",
    logChannel: "Kanal", logStart: "Start", logEnd: "Ende",
    logDuration: "Dauer", logOrigin: "Quelle", logDate: "Datum",
    timerDuration: "Timer-Dauer (Minuten)", timerScheduled: "Geplanter Start",
    soilMoistureMode: "Bodenfeuchte berücksichtigen",
    soilMoistureThreshold: "Bodenfeuchte-Schwelle (%)",
    frostProtection: "Frostschutz",
    frostTemperature: "Frost-Temperatur (°C)",
    frostValveProtection: "Ventil-Frostschutz (Ventile öffnen ohne Pumpe)",
    rainSensor: "Regensensor",
    rainSensorPin: "Regensensor GPIO-Pin",
    rainSensorActiveHigh: "Regensensor Active-High",
    useRainSensor: "Regensensor verwenden",
    moveUp: "Nach oben", moveDown: "Nach unten", deleteEntry: "Löschen",
    nextSchedule: "Nächster Zeitplan", noSchedule: "Kein Zeitplan aktiv",
    recentActivity: "Letzte Aktivitäten", noWeatherData: "Keine Daten",
    customTz: "Eigene Zeitzone (POSIX)",
    edit: "Bearbeiten",
    selectSensor: "Sensor auswählen", noSensorAvailable: "Kein Sensor verfügbar",
    soilSensorSelect: "Bodenfeuchte-Sensor",
    tipSensor: "Wähle den Sensor aus, der für diese Automatisierung genutzt werden soll.",
    tipAction: "Aktionen können genutzt werden, um externe Relais für Beleuchtung etc. zu schalten. Diese haben keine Bewässerungslogik (z.B. keine Pumpenzuordnung, keine Wetter-Abhängigkeit).",
    tipChannelType: "Ventil: Für Regner/Ventile. Benötigt ggf. eine Pumpe.\nPumpe: Für eine Wasserpumpe, die automatisch mit Ventilen schaltet.\nAktion: Für allgemeine Schaltausgaben (Licht, etc.) ohne Bewässerungslogik.",
    rainMin: "Trocken-Wert (Min)",
    rainMax: "Regen-Wert (Max)",
    tipRainMin: "Der analoge Messwert bei trockenem Sensor (kein Regen).",
    tipRainMax: "Der analoge Messwert bei starkem Regen (feuchter Sensor).",
    resetAllSchedules: "Alle löschen",
    resetSchedulesConfirmTitle: "Zeitpläne zurücksetzen",
    resetSchedulesConfirmText: "Möchtest du wirklich alle Zeitpläne löschen? Dies setzt alle Zeiten und Wochentage zurück.",
    tipStopValves: "Wenn aktiviert: Wird eine Pumpe manuell abgeschaltet, werden auch automatisch alle Ventile geschlossen, die diese Pumpe nutzen.",
    tipAutoMode: "Wenn aktiviert, werden Zeitpläne unter bestimmten Bedingungen (Regen, Frost, Bodenfeuchte) automatisch übersprungen.",
    tipRain: "Überspringt die Bewässerung, wenn der gemessene Niederschlag über der Schwelle liegt.",
    tipForecast: "Überspringt die Bewässerung, wenn der vorhergesagte Niederschlag über der Schwelle liegt.",
    tipSunset: "Bewässerung erst nach Sonnenuntergang starten, um Verdunstung zu minimieren.",
    tipSoilMoisture: "Überspringt die Bewässerung, wenn die gemessene Bodenfeuchte über der Schwelle liegt. Benötigt einen kalibrierten Bodenfeuchtesensor.",
    tipFrost: "Verhindert Bewässerung bei Temperaturen unter dem Schwellwert, um Frostschäden an Pflanzen und Leitungen zu vermeiden.",
    tipFrostValve: "Öffnet bei Frost die Ventile ohne die Pumpe einzuschalten, um ein Einfrieren der Wasserleitungen zu verhindern.",
    tipRainSensor: "Überspringt automatisch die Bewässerung bei erkanntem Regen. Unterstützt digitale (GPIO) und analoge Sensoren (Schwellenwert-Vergleich).",
    tipPump: "Ordnet diesem Ventil eine Pumpe zu, die automatisch mit ein- und ausgeschaltet wird.",
    tipMaxRunTime: "Maximale Laufzeit in Minuten. Sicherheitsfunktion gegen versehentlichen Dauerbetrieb.",
    tipEnabled: "Wenn deaktiviert, wird dieser Kanal bei Zeitplänen und Timer übersprungen. Manuelles Schalten bleibt möglich.",
    tipTimerDuration: "Dauer in Minuten, die jeder ausgewählte Kreislauf nacheinander bewässert wird.",
    tipTimerScheduled: "Wenn aktiviert, startet der Timer automatisch zur eingestellten Uhrzeit.",
    tipHostname: "Name des ESP32 im Netzwerk (mDNS). Erreichbar unter http://hostname.local",
    tipNtp: "Zeitserver für die automatische Zeitsynchronisation.",
    tipTimezone: "Zeitzone im POSIX-Format für korrekte Zeitberechnung.",
    tipWeatherService: "Wetterdienst für Niederschlagsdaten. OpenWeatherMap benötigt einen kostenlosen API-Key.",
    tipMqtt: "MQTT-Broker für die Integration in Smart-Home-Systeme wie Home Assistant.",
    tipMqttHA: "Automatische Erkennung durch Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO-Pin für das Relay-Modul. Muss ein Ausgangspin sein (nicht GPIO 34-39). Leer lassen oder -1 zum Deaktivieren.",
    tipButtonPin: "GPIO-Pin für den physischen Taster. Input-Only Pins (34-39) benötigen einen externen Widerstand. Leer lassen oder -1 zum Deaktivieren.",
    tipLedPin: "GPIO-Pin für die Status-LED. Blinkt bei automatischer Bewässerung, leuchtet dauerhaft bei manueller. Leer lassen oder -1 zum Deaktivieren.",
    pumpAssigned: "über",
    stopValvesOnPumpStop: "Ventile mit Pumpe abschalten", stopValvesTip: "Wenn aktiv, werden alle Ventile geschlossen, wenn die zugehörige Pumpe manuell abgeschaltet wird.",
    startPumpOnValveStart: "Pumpe mit Ventilen anschalten", startPumpTip: "Wenn aktiv, wird die zugeordnete Pumpe automatisch eingeschaltet, wenn ein Ventil geöffnet wird.",
    apPassword: "AP Passwort",
    timing: "Timing & Verzögerungen",
    pumpsAutoSwitched: "Pumpen werden automatisch mitgeschaltet",
    emergencyActivated: "NOT-AUS Aktiviert",
    emergencyReleased: "NOT-AUS Aufgehoben",
    actions: "Aktionen",
    originManual: "Manuell", originTimer: "Timer", originTimetable: "Zeitplan",
    originWeb: "Web UI", originButton: "Taste / Schalter", originMqtt: "MQTT",
    scheduleAction: "Einplanen", pleaseSelectChannel: "Bitte wähle mindestens einen Kanal aus.",
    pleaseSelectTime: "Bitte eine Uhrzeit auswählen.",
    appTitle: "Gartensprenger", emergencyBannerText: "NOT-AUS AKTIV - Alle Kanäle gesperrt",
    total: "Insgesamt", step: "Schritt", end: "Ende", activeSince: "aktiv seit",
    today: "Heute", tomorrow: "Morgen", day: "Tag", toggleAll: "Alle an/aus",
    noCircuits: "Keine Kreisläufe", logSubtitle: "Bewässerungsvorgänge ({count} Ereignisse)",
    clearLog: "Verlauf löschen",
    clearLogConfirmTitle: "Verlauf löschen",
    clearLogConfirmText: "Möchtest du wirklich den gesamten Bewässerungsverlauf löschen? Dies kann nicht rückgängig gemacht werden.",
    tipSchedule: "Zeitplan startet automatisch an aktivierten Tagen zur gewünschten Zeit.",
    emergencyAct: "Not-Aus (Ein)", emergencyRel: "Not-Aus (Aus)",
    scheduled: "Geplant", timerScheduledText: "Timer geplant",
    addSchedule: "Neuen Zeitplan hinzufügen", deleteSchedule: "Zeitplan löschen",
    scheduleTitle: "Zeitplan", days: "Tage", everyDay: "jeden Tag", daily: "Täglich", weekdays: "Mo-Fr", weekend: "Sa-So", noDays: "Keine Tage",
    channelDelay: "Pause zwischen Zonen (sek)", tipChannelDelay: "Zeit in Sekunden, die das System zwischen zwei Zonen pausiert.",
    seasonalAdjust: "Saisonale Anpassung (%)", tipSeasonalAdjust: "Prozentualer Multiplikator für die Dauer aller Zonen (Standard 100%).",
    pumpLeadTime: "Pumpen-Vorlauf (sek)", tipPumpLeadTime: "Pumpe startet X Sekunden bevor das Ventil öffnet, um Druck aufzubauen.",
    pumpLagTime: "Pumpen-Nachlauf (sek)", tipPumpLagTime: "Pumpe läuft X Sekunden weiter, nachdem das Ventil geschlossen wurde.",
    waterRestrictionsTitle: "Sperrzeiten",
    waterRestrictionEnable: "Sperrzeiten bei Wasserknappheit aktivieren",
    waterRestrictionBehavior: "Verhalten bei aktiver Bewässerung",
    tipWaterRestriction: "Sperrt die automatische Bewässerung während der heißesten Stunden des Tages, um Verdunstung und Verbrennungen der Pflanzen zu vermeiden.",
    waterRestrictionAbort: "Laufende Zyklen sofort abbrechen",
    waterRestrictionFinish: "Laufende Zyklen zu Ende führen",
    waterRestrictionStartHour: "Sperrzeit Beginn",
    waterRestrictionEndHour: "Sperrzeit Ende",
    waterRestrictionTempThreshold: "Temperatur-Grenzwert (°C)",
    waterRestrictionTempSource: "Temperaturquelle",
    waterRestrictionWarnManual: "Warnung bei manueller Bewässerung",
    tipWaterRestrictionWarnManual: "Zeigt eine Warnmeldung an, wenn während einer aktiven Sperrzeit manuell bewässert werden soll.",
    waterRestrictionWarnTitle: "Sperrzeit aktiv!",
    waterRestrictionWarnManualMsg: "Aktuell ist eine Sperrzeit bei Wasserknappheit aktiv (Temperatur- oder Zeitbegrenzung). Möchtest du die Bewässerung trotzdem manuell starten?",
    startAnyway: "Trotzdem starten",
    tempSourceAuto: "Automatisch (Sensor mit Wetter-Fallback)",
    tempSourceWeather: "Wetterdienst",
    tempSourceSensor: "Lokaler Sensor",
    serialTimestamps: "Zeitstempel",
    serialAutoscroll: "Autoscroll",
    serialExport: "Exportieren",
    serialClear: "Löschen",
    serialBack: "Zurück",
    serialConnecting: "Verbinde...",
    serialConnected: "Verbunden",
    serialDisconnected: "Getrennt",
    serialOpenNewTab: "In neuem Tab öffnen",
    weatherEnabled: "Wetter-Dienst aktivieren",
    tipWeatherEnabled: "Wetterdaten abfragen, auf dem Dashboard anzeigen und für die Bewässerungslogik verwenden.",
    weatherShowForecast: "Wettervorhersage anzeigen",
    tipWeatherShowForecast: "Eine Kachel mit Temperatur, Regenwahrscheinlichkeit und Wettersymbol auf dem Dashboard anzeigen.",
    weatherForecast: "Aktuelles Wetter & Vorhersage",
    rainRisk: "Regenwahrscheinlichkeit",
    weatherModel: "Wettermodell",
    tipWeatherModel: "Spezifisches Vorhersagemodell für Open-Meteo. 'Auto' (Best Match) wählt automatisch das am besten geeignete Modell für den Standort.",
    precipitationProbabilityForecast: "Regenwahrscheinlichkeits-Schwelle (%)",
    tipPrecipitationProbabilityForecast: "Überspringt die Bewässerung nur, wenn die vorhergesagte Regenwahrscheinlichkeit über dieser Schwelle liegt.",
    considerForecastProbability: "Regenwahrscheinlichkeit berücksichtigen",
    tipForecastProbability: "Überspringt die Bewässerung nur, wenn auch die vorhergesagte Regenwahrscheinlichkeit über dem Schwellwert liegt.",
    sunsetTime: "Sonnenuntergang",
    source: "Quelle",
    sensor: "Sensor",
    selectFile: "Datei auswählen...",
    w_clear: "Klar",
    w_partly_cloudy: "Teils bewölkt",
    w_cloudy: "Bewölkt",
    w_fog: "Nebel",
    w_drizzle: "Nieselregen",
    w_rain: "Regen",
    w_snow: "Schnee",
    w_rain_showers: "Regenschauer",
    w_thunderstorm: "Gewitter",
    builtBy: "Entwickelt von",
    creditsLicense: "GPLv3 Lizenz · Open Source",
    creditsViewSource: "Quellcode auf GitHub",
    soilMin: "Trockenwert (Min)",
    soilMax: "Feuchtwert (Max)",
    tipSoilMin: "Der gemessene Analogwert bei absolut trockener Erde (z.B. in der Luft). Höhere Werte bedeuten trockener.",
    tipSoilMax: "Der gemessene Analogwert bei sehr feuchter Erde (z.B. in einem Wasserglas). Niedrigere Werte bedeuten feuchter.",
    tipPowerPin: "Optionaler GPIO-Pin zur Stromversorgung des Sensors. Kann leer gelassen werden (-1), wenn der Sensor dauerhaft versorgt wird. Wird ansonsten nur während der Messung eingeschaltet, um Korrosion zu verhindern.",
    offset: "Offset",
    tempOffset: "Temperatur-Offset (°C)",
    humOffset: "Feuchte-Offset (%)",
    pressOffset: "Luftdruck-Offset (hPa)",
    soilOffset: "Bodenfeuchte-Offset (%)",
    rainOffset: "Regen-Offset (%)",
    tipOffset: "Korrekturwert (Offset), der auf die Messwerte addiert oder subtrahiert wird (z.B. 1.5 oder -2.0).",
    calibrate: "Kalibrieren",
    calibTitle: "Sensor-Kalibrierung (Bodenfeuchte / Regen)",
    calibRawValue: "Aktueller ADC-Rohwert",
    calibMinWet: "Nass-Grenzwert (im Wasser / 100 %)",
    calibMaxDry: "Trocken-Grenzwert (an der Luft / 0 %)",
    calibMoisturePreview: "Errechnete Feuchte",
    calibReset: "Min/Max zurücksetzen",
    calibApplyWet: "Aktuellen Wert als Feuchtwert setzen",
    calibApplyDry: "Aktuellen Wert als Trockenwert setzen",
    calibApplyBoth: "Werte übernehmen & speichern",
    calibInstructions: "Anleitung zur Kalibrierung:",
    calibStep1: "Sensor trocken in die Luft halten -> Wert stabilisieren lassen -> 'Aktuellen Wert als Trockenwert setzen'.",
    calibStep2: "Sensor bis zur Grenze in ein Wasserglas tauchen -> 'Aktuellen Wert als Feuchtwert setzen'.",
    calibStep3: "'Werte übernehmen & speichern' klicken, um die Kalibrierung direkt im ESP32 zu sichern.",
    calibAppliedSuccess: "Kalibrierungswerte erfolgreich gespeichert!",
    calibInvalidPin: "Bitte wähle zuerst einen gültigen Daten-Pin (GPIO) für den Sensor aus.",
    powerConstant: "Dauerstrom (kein Power-Pin)",
    powerNotUsed: "Power: nicht belegt",
    setupNewWifi: "Neues WLAN einrichten...",
    autoRebootEnabled: "Täglichen Neustart aktivieren",
    autoRebootHour: "Uhrzeit für Neustart",
    tipAutoReboot: "Startet den ESP32 täglich zu einer festgelegten Uhrzeit neu (sofern gerade keine Bewässerung aktiv ist und kein Zeitplan ansteht), um Speicherfragmentierung zu verhindern.",
    buttonLock: "Tastensperre (physische Knöpfe)",
    tipButtonLock: "Sperrt das manuelle Schalten über physische Gerätetasten gegen versehentliche Betätigung komplett. Im Not-Aus-Modus hebt langes Drücken (3 Sekunden) den Not-Aus weiterhin auf.",
    statusLedEnabled: "Status-LED aktivieren",
    tipStatusLedEnabled: "Aktiviert die globale Status-LED zur Anzeige des Systemzustands (OTA, WLAN-Verbindung, Not-Aus, laufende Bewässerung, Heartbeat).",
    statusLedPin: "Status-LED Pin (GPIO)",
    maxLogEntries: "Maximale Log-Einträge",
    tipMaxLogEntries: "Maximale Anzahl an anzuzeigenden/speichernden Protokolleinträgen (1-60).",
    appName: "App-Name",
    backupWarningTitle: "Werkseinstellungen zurücksetzen",
    backupWarningText: "Achtung: Dies wird alle Einstellungen unwiderruflich löschen. Möchtest du vor dem Zurücksetzen ein Backup deiner Konfiguration herunterladen?",
    downloadBackup: "Backup herunterladen",
    proceedReset: "Zurücksetzen",
    activeLevel: "Aktiv-Pegel",
    tipActiveLevel: "Bestimmt den aktiven Pegel für Regen: Active-Low (Signal wird bei Regen auf 0V gezogen) oder Active-High (Signal geht bei Regen auf 3.3V).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Lufttemperatur & Luftfeuchtigkeit (BME280 zusätzlich Luftdruck).\nSOIL_ANALOG/CAPACITIVE: Bodenfeuchtigkeit (in der Erde platziert).\nDS18B20: Bodentemperatur.\nRAIN_ANALOG/DIGITAL: Akuter Regen (dem Himmel ausgesetzt).",
    tipDataPin: "Der GPIO-Pin des ESP32, an den die Datenleitung des Sensors angeschlossen ist.",
    tipI2cAddress: "Die I²C-Adresse des Sensors (z.B. 0x76 oder 0x44). Wenn leer (-1), wird der Standard der Bibliothek verwendet.",
    rainSensorThreshold: "Regensensor-Schwelle (%)",
    unknown: "Unbekannt",
    inactive: "Inaktiv",
    scanning: "Suche nach Netzwerken...",
    noNetworks: "Keine Netzwerke gefunden",
    scanFailed: "Fehler bei der Suche",
    pinmapLoadError: "Fehler beim Laden des Pinbelegungsplans",
    rr_POWERON_RESET: "Power-On / Kaltstart",
    rr_SW_RESET: "Software-Neustart",
    rr_OWDT_RESET: "Watchdog-Reset",
    rr_DEEPSLEEP_RESET: "Deep-Sleep Aufwachen",
    rr_SDIO_RESET: "SDIO-Reset",
    rr_TG0WDT_SYS_RESET: "Timer-Watchdog-Reset",
    rr_TG1WDT_SYS_RESET: "Timer-Watchdog-Reset",
    rr_RTCWDT_SYS_RESET: "RTC-Watchdog-Reset",
    rr_INTRUSION_RESET: "Intrusion-Reset",
    rr_TGWDT_CPU_RESET: "CPU-Watchdog-Reset",
    rr_SW_CPU_RESET: "Software-CPU-Reset",
    rr_RTCWDT_CPU_RESET: "RTC-CPU-Reset",
    rr_RTCWDT_BROWN_OUT_RESET: "Spannungseinbruch (Brownout)",
    rr_RTCWDT_RTC_RESET: "RTC-Reset",
    configDiffTitle: "Konfigurations-Diff & Prüfung",
    configDiffSubtitle: "Überprüfe alle Änderungen und Pinbelegungen vor dem Anwenden:",
    configDiffNoChanges: "Keine Unterschiede zur aktuell aktiven Konfiguration festgestellt.",
    configDiffApply: "Konfiguration anwenden & neu laden",
    pinConflictDetected: "KRITISCHE PIN-KONFLIKTE FESTGESTELLT",
    flashPinWarningText: "Verwendet interne SPI-Flash Pins (GPIO 6-11)! Dies führt zu Boot-Schleifen oder Abstürzen!",
    inputOnlyPinWarningText: "Eingangspins (GPIO 34-39) können nicht für Relais oder Status-LEDs als Ausgang verwendet werden!",
    duplicatePinWarningText: "Ein GPIO-Pin wird mehrfach zugewiesen:",
    oldVal: "Aktuell",
    diffSection: "Bereich",
    diffParam: "Parameter",
    newVal: "Neu",
    sectionChanged: "Änderungen",
    invalidConfigFile: "Ungültige Konfigurationsdatei (kein valides ESP32-Gartensprenger JSON).",
    flowSensor: "Durchfluss",
    flowSensorLong: "Durchflusssensor",
    flowRate: "Durchflussrate",
    todayVolume: "Heute",
    sessionVolume: "Laufende Bewässerung",
    totalVolume: "Gesamtvolumen",
    pulsesPerLiter: "Impulse / Liter (K-Faktor)",
    tipPulsesPerLiter: "Kalibrierungswert des Durchflusssensors in Impulsen pro Liter (z. B. 450 für YF-S201).",
    minFlowThreshold: "Mindest-Durchfluss (L/min)",
    tipMinFlowThreshold: "Mindest-Durchflussrate, ab der Wasserfluss registriert wird.",
    leakProtection: "Rohrbruch- & Leckageschutz",
    tipLeakProtection: "Löst Not-Aus aus, wenn Durchfluss ohne aktive Ventile registriert wird (z. B. Rohrbruch oder undichter Kreis).",
    leakNoDemandTimeout: "Leckage-Timeout ohne Ventil (Sek.)",
    tipLeakNoDemandTimeout: "Dauer in Sekunden, wie lange Durchfluss ohne offene Ventile toleriert wird, bevor Not-Aus auslöst.",
    dryRunProtection: "Pumpen-Trockenlaufschutz",
    tipDryRunProtection: "Löst Not-Aus aus, wenn eine Pumpe ohne registrierten Wasserfluss läuft (z. B. leere Zisterne oder blockierte Ansaugung).",
    dryRunTimeout: "Trockenlauf-Timeout Pumpe (Sek.)",
    tipDryRunTimeout: "Dauer in Sekunden ohne Wasserfluss bei laufender Pumpe bis zur Schutzabschaltung.",
    resetFlow: "Zähler zurücksetzen",
    resetFlowToday: "Heute zurücksetzen",
    resetFlowTotal: "Gesamt zurücksetzen",
    resetFlowTodayConfirm: "Möchtest du das heute erfasste Wasservolumen auf 0 zurücksetzen?",
    resetFlowTotalConfirm: "Möchtest du das gesamte Lebensdauer-Wasservolumen auf 0 zurücksetzen?",
    leakAlertUnintended: "LECKAGE: Durchfluss ohne offene Ventile!",
    leakAlertDryRun: "TROCKENLAUF: Pumpe aktiv ohne Wasserfluss!",
    enableFlowLogic: "Durchflusslogik aktivieren",
    tipEnableFlowLogic: "Wenn aktiviert, wird die nachfolgende Logik eines Durchflusssensors angewendet.",
    synchronousWatering: "Synchrone Bewässerung (Parallelbetrieb)",
    tipSynchronousWatering: "Wenn aktiviert, öffnen alle ausgewählten Bewässerungskreise gleichzeitig und schalten individuell nach ihrer konfigurierten Laufzeit ab. Bei Deaktivierung laufen die Kreise nacheinander (sequentiell).",
    shtHeater: "Sensor-Heizung (Entkondensierung)",
    tipShtHeater: "Aktiviert die interne Heizung des SHT3x/4x (SHT30/31/35, SHT40/41/45), um Feuchtigkeit oder Kondenswasser auf der Sensormembran zu verdampfen.",
    heatNow: "Jetzt heizen",
    heating: "Heizt...",
    cooling: "Kühlt ab...",
    heaterDuration: "Heizdauer",
    tipHeaterDuration: "Dauer der Beheizung in Sekunden (empfohlen: 5-20s).",
    heaterAuto: "Automatische Entkondensierung",
    tipHeaterAuto: "Aktiviert die Heizung automatisch nach Zeitplan oder bei hoher Luftfeuchtigkeit.",
    heaterMode: "Auslösemodus",
    tipHeaterMode: "Wähle, ob die Heizung nach Zeitplan, bei Feuchte-Schwellenwert oder bei beidem auslösen soll.",
    heaterModeSchedule: "Zeitplan (Feste Uhrzeit)",
    heaterModeThreshold: "Feuchte-Schwellenwert (> X%)",
    heaterModeBoth: "Beides (Zeitplan & Schwellenwert)",
    heaterTime: "Heiz-Uhrzeit",
    tipHeaterTime: "Uhrzeit (HH:MM), zu der nachts die Heizung für Kondenswasser gestartet wird.",
    heaterThreshold: "Schwellenwert Feuchte (%)",
    tipHeaterThreshold: "Heizung auslösen, wenn die relative Luftfeuchtigkeit diesen Wert erreicht oder überschreitet.",
    heaterCooldown: "Sperrzeit / Cooldown (Min)",
    tipHeaterCooldown: "Mindestpause zwischen zwei automatischen Heizzyklen, um Dauerschleifen zu verhindern.",
    heaterStarted: "Sensor-Heizung aktiviert",
    heaterFailed: "Heizung konnte nicht gestartet werden",
    heaterSensorOffline: "Sensor nicht verbunden oder offline",
    heaterCompleted: "Heizung beendet, Sensor kühlt ab",
  },
  // MARK: english
  en: {
    dashboard: "Dashboard", timer: "Timer", schedule: "Schedule",
    settings: "Settings", system: "System", emergency: "EMERGENCY STOP",
    emergencyRelease: "Release emergency", temperature: "Temperature",
    humidity: "Humidity", soilMoisture: "Soil Moisture",
    rainPast: "Precipitation", rainForecast: "Forecast",
    channels: "Channels", sensors: "Sensors", network: "Network",
    weather: "Weather", logic: "Logic", automation: "Automation", mqtt: "MQTT",
    on: "ON", off: "OFF", save: "Save", cancel: "Cancel", close: "Close",
    pinmap: "Pinout", pinMapTitle: "GPIO Pin Map ESP32-WROOM",
    pinMapType: "Type", pinMapStatus: "Status / Assignment",
    pinMapUnused: "No pins assigned",
    start: "Start", stop: "Stop", duration: "Duration", min: "min",
    enabled: "Enabled", disabled: "Disabled", name: "Name",
    type: "Type", valve: "Valve", pump: "Pump", action: "Action",
    relayPin: "Relay Pin", buttonPin: "Button Pin", ledPin: "LED Pin",
    maxRunTime: "Max Runtime (Minutes)", pumpAssignment: "Pump Assignment",
    none: "None", addChannel: "Add Channel",
    removeChannel: "Remove Channel", saved: "Saved!",
    channelLabel: "Channel", sensorLabel: "Sensor", maxNineChannels: "Maximum 9 channels",
    maxSixSensors: "Maximum 6 sensors", minOneChannel: "At least 1 channel",
    tipSensorEnabled: "When disabled, this sensor provides no readings and is ignored in control logic.",
    reloadTitleUpdate: "Please reload the page to update the app title",
    espTime: "ESP time:",
    error: "Error", timerSettings: "Timer Settings",
    scheduleTime: "Start Time", selectChannels: "Select Channels",
    startNow: "Start Now", stopAll: "Stop All",
    monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday",
    thursday: "Thursday", friday: "Friday", saturday: "Saturday",
    sunday: "Sunday", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu",
    fri: "Fri", sat: "Sat", sun: "Sun", active: "Active", time: "Time",
    edit: "Edit", moveUp: "Move up", moveDown: "Move down", deleteEntry: "Delete",
    hostname: "Hostname", ntpServer: "NTP Server", timezone: "Timezone",
    offlineMode: "Offline Mode", tipOfflineMode: "Disables WiFi connection attempts on boot and starts the soft AP persistently for local control.",
    syncTime: "Synchronize System Time", syncTimeBtn: "Sync Now", syncTimeTip: "Aligns the ESP32 clock with the system time of your browser/device or NTP server.",
    timeSyncedNtp: "Time successfully synchronized with NTP server!", timeSyncedManual: "Time successfully synchronized with browser!",
    ssid: "SSID", password: "Password", connect: "Connect",
    scanNetworks: "Scan Networks", weatherService: "Weather Service",
    lastWeatherUpdate: "Last updated",
    windSpeed: "Wind Speed",
    soilMoistureSim: "Soil Moisture (sim.)",
    soilTempSim: "Soil Temp (sim.)",
    apiKey: "API Key", latitude: "Latitude", longitude: "Longitude",
    apPassword: "AP Password",
    durationPast: "Past Hours", durationForecast: "Forecast Hours",
    autoMode: "Auto Mode", considerRain: "Consider Precipitation",
    considerForecast: "Consider Forecast",
    precipitationThreshold: "Precipitation Threshold (mm)",
    forecastThreshold: "Forecast Threshold (mm)",
    considerSunset: "Consider Sunset",
    mqttEnabled: "MQTT Enabled", mqttServer: "Broker", mqttPort: "Port",
    mqttUser: "User", mqttPassword: "Password",
    mqttTopic: "Topic Prefix", mqttHA: "Home Assistant Discovery",
    mqttConnected: "Connected", mqttDisconnected: "Disconnected", notConnected: "Not connected",
    restart: "Restart", reset: "Factory Reset", downloadConfig: "Download Config",
    uploadConfig: "Upload Config", resetConfirm: "Really reset all settings?",
    restartConfirm: "Restart ESP32?", confirm: "Confirm",
    version: "Version", ip: "IP Address", gateway: "Gateway", subnet: "Subnet Mask", macAddr: "MAC Address", chipModel: "Chip Model",
    uptime: "Uptime", freeHeap: "Free RAM", minFreeHeap: "Min Free RAM", flashSize: "Flash",
    cpuTemp: "CPU Temperature", maxAllocHeap: "Max Allocatable RAM", flashSpeed: "Flash Speed",
    flashMode: "Flash Mode", resetReasonLabel: "Last Reset Reason",
    rr_poweron: "Power-on", rr_ext: "External Pin Reset", rr_sw: "Software Reset",
    rr_panic: "Software Panic", rr_wdt: "Watchdog Reset",
    rr_deepsleep: "Deep Sleep Wakeup", rr_brownout: "Brownout (Voltage Drop)",
    rr_unknown: "Unknown",
    cpuFreq: "CPU Frequency", filesystem: "Filesystem",
    sensorType: "Sensor Type", dataPin: "Data Pin", powerPin: "Power Pin",
    i2cAddress: "I²C Address", addSensor: "Add Sensor",
    removeSensor: "Remove Sensor", available: "Available",
    unavailable: "Unavailable", rebootRecommended: "Reboot recommended",
    emergencyActive: "EMERGENCY STOP ACTIVE", wateringActive: "Watering active",
    noSensors: "No sensors configured",
    refreshWeather: "Refresh Weather", webserial: "WebSerial",
    pinWarning: "Pin Warning", pinInUse: "Pin already in use",
    wifiConnected: "WiFi connected", signal: "Signal", wifi: "WiFi",
    log: "History", noLogEntries: "No watering events recorded yet.",
    logChannel: "Channel", logStart: "Start", logEnd: "End",
    logDuration: "Duration", logOrigin: "Source", logDate: "Date",
    timerDuration: "Timer Duration (Minutes)", timerScheduled: "Scheduled Start",
    soilMoistureMode: "Consider Soil Moisture",
    soilMoistureThreshold: "Soil Moisture Threshold (%)",
    frostProtection: "Frost Protection",
    frostTemperature: "Frost Temperature (°C)",
    frostValveProtection: "Valve Frost Protection (open valves w/o pump)",
    rainSensor: "Rain Sensor",
    rainSensorPin: "Rain Sensor GPIO Pin",
    rainSensorActiveHigh: "Rain Sensor Active-High",
    useRainSensor: "Use Rain Sensor",
    nextSchedule: "Next Schedule", noSchedule: "No schedule active",
    recentActivity: "Recent Activity", noWeatherData: "No data",
    customTz: "Custom Timezone (POSIX)",
    selectSensor: "Select sensor", noSensorAvailable: "No sensor available",
    soilSensorSelect: "Soil Moisture Sensor",
    tipSensor: "Select the sensor to be used for this automation.",
    tipAction: "Actions can be used to switch external relays for lighting, etc. They have no watering logic (e.g. no pump assignment, no weather dependency).",
    tipChannelType: "Valve: For sprinklers/valves. Requires a pump if configured.\nPump: For a water pump that runs automatically when valves open.\nAction: For general switching (lighting, etc.) without watering logic.",
    rainMin: "Dry Value (Min)",
    rainMax: "Rain Value (Max)",
    tipRainMin: "The analog reading when the sensor is completely dry.",
    tipRainMax: "The analog reading when the sensor is completely wet (rain).",
    resetAllSchedules: "Reset All",
    resetSchedulesConfirmTitle: "Reset Schedules",
    resetSchedulesConfirmText: "Are you sure you want to delete all schedules? This will reset all times and weekdays.",
    tipStopValves: "If enabled: Manually turning off a pump will automatically close all valves that use this pump.",
    tipAutoMode: "When enabled, schedules will be skipped under certain conditions (rain, frost, soil moisture).",
    tipRain: "Skips watering if measured precipitation exceeds the threshold.",
    tipForecast: "Skips watering if forecasted precipitation exceeds the threshold.",
    tipSunset: "Start watering only after sunset to minimize evaporation.",
    tipSoilMoisture: "Skips watering if measured soil moisture exceeds the threshold. Requires a calibrated soil moisture sensor.",
    tipFrost: "Prevents watering at temperatures below the threshold to avoid frost damage to plants and pipes.",
    tipFrostValve: "Opens valves without the pump during frost to prevent pipe freezing.",
    tipRainSensor: "Automatically skips watering when rain is detected. Supports digital (GPIO) and analog sensors (threshold comparison).",
    tipPump: "Assigns a pump to this valve that will be automatically activated together.",
    tipMaxRunTime: "Maximum runtime in minutes. Safety feature against accidental continuous operation.",
    tipEnabled: "When disabled, this channel is skipped in schedules and timer. Manual control remains possible.",
    tipTimerDuration: "Duration in minutes that each selected circuit will be watered sequentially.",
    tipTimerScheduled: "When enabled, the timer starts automatically at the set time.",
    tipHostname: "Name of the ESP32 on the network (mDNS). Reachable at http://hostname.local",
    tipNtp: "Time server for automatic time synchronization.",
    tipTimezone: "Timezone in POSIX format for correct time calculation.",
    tipWeatherService: "Weather service for precipitation data. OpenWeatherMap requires a free API key.",
    tipMqtt: "MQTT broker for integration into smart home systems like Home Assistant.",
    tipMqttHA: "Automatic detection by Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO pin for the relay module. Must be an output pin (not GPIO 34-39). Leave empty or -1 to disable.",
    tipButtonPin: "GPIO pin for the physical button. Input-only pins (34-39) require an external resistor. Leave empty or -1 to disable.",
    tipLedPin: "GPIO pin for the status LED. Blinks during automatic watering, steady during manual. Leave empty or -1 to disable.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Close valves on pump stop", stopValvesTip: "If active, all valves will be closed when the associated pump is stopped manually.",
    startPumpOnValveStart: "Turn pump on with valves", startPumpTip: "If active, the assigned pump will be started automatically when a valve is opened.",
    timing: "Timing & Delays",
    pumpsAutoSwitched: "Pumps are switched automatically",
    emergencyActivated: "EMERGENCY STOP Activated",
    emergencyReleased: "EMERGENCY STOP Released",
    actions: "Actions",
    originManual: "Manual", originTimer: "Timer", originTimetable: "Timetable",
    originWeb: "Web UI", originButton: "Hardware Button", originMqtt: "MQTT",
    scheduleAction: "Schedule", pleaseSelectChannel: "Please select at least one channel.",
    pleaseSelectTime: "Please select a time.",
    appTitle: "Garden Sprinkler", emergencyBannerText: "EMERGENCY STOP ACTIVE - All channels blocked",
    total: "Total", step: "Step", end: "End", activeSince: "active since",
    today: "Today", tomorrow: "Tomorrow", day: "Day", toggleAll: "Toggle all",
    noCircuits: "No circuits", logSubtitle: "Watering events ({count} events)",
    clearLog: "Clear History",
    clearLogConfirmTitle: "Clear History",
    clearLogConfirmText: "Are you sure you want to clear the entire watering history? This cannot be undone.",
    tipSchedule: "Schedule starts automatically on enabled days at the specified time.",
    emergencyAct: "Emergency (On)", emergencyRel: "Emergency (Off)",
    scheduled: "Scheduled", timerScheduledText: "Timer scheduled",
    addSchedule: "Add new schedule", deleteSchedule: "Delete schedule",
    scheduleTitle: "Schedule", days: "Days", everyDay: "every day", daily: "Daily", weekdays: "Mon-Fri", weekend: "Sat-Sun", noDays: "No days",
    channelDelay: "Delay between zones (sec)", tipChannelDelay: "Time in seconds the system pauses between two zones.",
    seasonalAdjust: "Seasonal Adjustment (%)", tipSeasonalAdjust: "Percentage multiplier for the duration of all zones (default 100%).",
    pumpLeadTime: "Pump Lead Time (sec)", tipPumpLeadTime: "Pump starts X seconds before the valve opens to build pressure.",
    pumpLagTime: "Pump Lag Time (sec)", tipPumpLagTime: "Pump keeps running for X seconds after the valve closes.",
    waterRestrictionsTitle: "Restrictions",
    waterRestrictionEnable: "Enable water scarcity restrictions",
    waterRestrictionBehavior: "Behavior during active watering",
    tipWaterRestriction: "Blocks automatic watering during the hottest hours of the day to prevent evaporation and plant burns.",
    waterRestrictionAbort: "Abort active cycles immediately",
    waterRestrictionFinish: "Let active cycles finish",
    waterRestrictionStartHour: "Restriction Start",
    waterRestrictionEndHour: "Restriction End",
    waterRestrictionTempThreshold: "Temperature threshold (°C)",
    waterRestrictionTempSource: "Temperature source",
    waterRestrictionWarnManual: "Warning on manual watering",
    tipWaterRestrictionWarnManual: "Displays a warning confirmation when attempting to manually water during active restriction hours.",
    waterRestrictionWarnTitle: "Water restriction active!",
    waterRestrictionWarnManualMsg: "A water restriction is currently active (temperature or time limits exceeded). Do you want to start watering manually anyway?",
    startAnyway: "Start anyway",
    tempSourceAuto: "Automatic (Sensor with weather fallback)",
    tempSourceWeather: "Weather service",
    tempSourceSensor: "Local sensor",
    serialTimestamps: "Timestamps",
    serialAutoscroll: "Autoscroll",
    serialExport: "Export",
    serialClear: "Clear",
    serialBack: "Back",
    serialConnecting: "Connecting...",
    serialConnected: "Connected",
    serialDisconnected: "Disconnected",
    serialOpenNewTab: "Open in new tab",
    weatherEnabled: "Enable Weather Service",
    tipWeatherEnabled: "Fetch weather data, show on the dashboard, and use in the watering logic.",
    weatherShowForecast: "Show weather forecast",
    tipWeatherShowForecast: "Show a card with temperature, rain probability, and weather icon on the dashboard.",
    weatherForecast: "Current Weather & Forecast",
    rainRisk: "Rain probability",
    weatherModel: "Weather Model",
    tipWeatherModel: "Specific forecast model for Open-Meteo. 'Auto' (Best Match) automatically selects the most suitable model for the location.",
    precipitationProbabilityForecast: "Rain Probability Threshold (%)",
    tipPrecipitationProbabilityForecast: "Only skips watering if the forecasted rain probability is above this threshold.",
    considerForecastProbability: "Consider rain probability",
    tipForecastProbability: "Only skips watering if the forecasted rain probability is above the threshold.",
    sunsetTime: "Sunset",
    source: "Source",
    sensor: "Sensor",
    selectFile: "Select file...",
    w_clear: "Clear",
    w_partly_cloudy: "Partly cloudy",
    w_cloudy: "Cloudy",
    w_fog: "Fog",
    w_drizzle: "Drizzle",
    w_rain: "Rain",
    w_snow: "Snow",
    w_rain_showers: "Rain showers",
    w_thunderstorm: "Thunderstorm",
    builtBy: "Built by",
    creditsLicense: "GPLv3 License · Open Source",
    creditsViewSource: "View Source on GitHub",
    soilMin: "Dry Value (Min)",
    soilMax: "Wet Value (Max)",
    tipSoilMin: "The measured analog value in dry soil (or in the air). Higher values mean drier.",
    tipSoilMax: "The measured analog value in wet soil (or in a glass of water). Lower values mean wetter.",
    tipPowerPin: "(Optional) GPIO pin to power the sensor. Leave empty (-1) if permanently powered. Switched on only during measurement to prevent corrosion.",
    offset: "Offset",
    tempOffset: "Temperature Offset (°C)",
    humOffset: "Humidity Offset (%)",
    pressOffset: "Pressure Offset (hPa)",
    soilOffset: "Soil Moisture Offset (%)",
    rainOffset: "Rain Offset (%)",
    tipOffset: "Correction value (offset) added to or subtracted from measured values (e.g. 1.5 or -2.0).",
    calibrate: "Calibrate",
    calibTitle: "Sensor Calibration (Soil Moisture / Rain)",
    calibRawValue: "Current ADC Raw Value",
    calibMinWet: "Wet threshold (in water / 100%)",
    calibMaxDry: "Dry threshold (in air / 0%)",
    calibMoisturePreview: "Calculated Moisture",
    calibReset: "Reset Min/Max",
    calibApplyWet: "Set Current Value as Wet",
    calibApplyDry: "Set Current Value as Dry",
    calibApplyBoth: "Apply & Save Values",
    calibInstructions: "Calibration Guide:",
    calibStep1: "Hold clean sensor in dry air -> allow reading to stabilize -> 'Set Current Value as Dry'.",
    calibStep2: "Dip sensor into a glass of water -> allow reading to stabilize -> 'Set Current Value as Wet'.",
    calibStep3: "Click 'Apply & Save Values' to store calibration in ESP32.",
    calibAppliedSuccess: "Calibration values successfully saved!",
    calibInvalidPin: "Please select a valid data pin (GPIO) for the sensor first.",
    powerConstant: "Continuous power (no power pin)",
    powerNotUsed: "Power: not connected",
    setupNewWifi: "Set up new WiFi...",
    autoRebootEnabled: "Enable daily reboot",
    autoRebootHour: "Reboot hour",
    tipAutoReboot: "Automatically restarts the ESP32 daily at a specified hour (unless watering is active or a schedule is upcoming) to prevent memory fragmentation.",
    buttonLock: "Button Lock (Physical Buttons)",
    tipButtonLock: "Locks manual control via physical device buttons to prevent accidental operation completely. In Emergency Stop mode, a long press (3 seconds) will still release the emergency.",
    statusLedEnabled: "Enable Status LED",
    tipStatusLedEnabled: "Enables the global status LED to display the system state (OTA, WiFi connection, Emergency Stop, active watering, heartbeat).",
    statusLedPin: "Status LED Pin (GPIO)",
    maxLogEntries: "Maximum Log Entries",
    tipMaxLogEntries: "Maximum number of log entries to display/keep (1-60).",
    appName: "App Name",
    backupWarningTitle: "Factory Reset",
    backupWarningText: "Warning: This will delete all settings permanently. Do you want to download a backup of your configuration before continuing?",
    downloadBackup: "Download Backup",
    proceedReset: "Reset",
    activeLevel: "Active Level",
    tipActiveLevel: "Determines the active logic level for rain: Active-Low (signal pulled to 0V when raining) or Active-High (signal goes to 3.3V when raining).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Air temperature & humidity (BME280 also air pressure).\nSOIL_ANALOG/CAPACITIVE: Soil moisture (placed in the soil).\nDS18B20: Soil temperature.\nRAIN_ANALOG/DIGITAL: Direct rain/precipitation (exposed to the sky).",
    tipDataPin: "The GPIO pin of the ESP32 connected to the sensor's data line.",
    tipI2cAddress: "The I²C address of the sensor (e.g. 0x76 or 0x44). If empty (-1), the library default is used.",
    rainSensorThreshold: "Rain Sensor Threshold (%)",
    unknown: "Unknown",
    inactive: "Inactive",
    scanning: "Scanning for networks...",
    noNetworks: "No networks found",
    scanFailed: "Scan failed",
    pinmapLoadError: "Failed to load pinout map",
    rr_POWERON_RESET: "Power-on Reset",
    rr_SW_RESET: "Software Reset",
    rr_OWDT_RESET: "Watchdog Reset",
    rr_DEEPSLEEP_RESET: "Deep-Sleep Wakeup",
    rr_SDIO_RESET: "SDIO Reset",
    rr_TG0WDT_SYS_RESET: "Timer Watchdog Reset",
    rr_TG1WDT_SYS_RESET: "Timer Watchdog Reset",
    rr_RTCWDT_SYS_RESET: "RTC Watchdog Reset",
    rr_INTRUSION_RESET: "Intrusion Reset",
    rr_TGWDT_CPU_RESET: "CPU Watchdog Reset",
    rr_SW_CPU_RESET: "Software CPU Reset",
    rr_RTCWDT_CPU_RESET: "RTC CPU Reset",
    rr_RTCWDT_BROWN_OUT_RESET: "Brownout Reset (Voltage Dip)",
    rr_RTCWDT_RTC_RESET: "RTC Reset",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Section",
    diffParam: "Parameter",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Flow Sensor",
    flowSensorLong: "Flow Sensor & Meter",
    flowRate: "Flow Rate",
    todayVolume: "Today",
    sessionVolume: "Active Session",
    totalVolume: "Total Volume",
    pulsesPerLiter: "Pulses / Liter (K-Factor)",
    tipPulsesPerLiter: "Flow sensor calibration factor in pulses per liter (e.g. 450 for YF-S201).",
    minFlowThreshold: "Min Flow Threshold (L/min)",
    tipMinFlowThreshold: "Minimum flow rate to register water flow.",
    leakProtection: "Pipe Burst & Leakage Protection",
    tipLeakProtection: "Triggers emergency shutoff if water flow is detected without any active valves (pipe burst / unintended flow).",
    leakNoDemandTimeout: "Unintended Flow Timeout (sec)",
    tipLeakNoDemandTimeout: "Duration in seconds water flow is tolerated without open valves before triggering emergency shutoff.",
    dryRunProtection: "Pump Dry-Run Protection",
    tipDryRunProtection: "Triggers emergency shutoff if a pump runs without registered water flow (empty cistern or dry suction).",
    dryRunTimeout: "Pump Dry-Run Timeout (sec)",
    tipDryRunTimeout: "Duration in seconds with 0 flow while pump is running before emergency shutoff.",
    resetFlow: "Reset Counters",
    resetFlowToday: "Reset Today",
    resetFlowTotal: "Reset Total",
    resetFlowTodayConfirm: "Do you want to reset today's water volume to 0?",
    resetFlowTotalConfirm: "Do you want to reset the cumulative lifetime water volume to 0?",
    leakAlertUnintended: "LEAK DETECTED: Flow without open valves!",
    leakAlertDryRun: "DRY RUN: Pump active without water flow!",
    enableFlowLogic: "Enable Flow Logic",
    tipEnableFlowLogic: "When enabled, the following flow sensor logic is applied.",
    synchronousWatering: "Synchronous Watering (Parallel Mode)",
    tipSynchronousWatering: "When enabled, all selected irrigation channels open simultaneously and turn off individually after their runtime. When disabled, zones run one after another (sequentially).",
    shtHeater: "Sensor Heater (De-condensation)",
    tipShtHeater: "Activates the internal SHT3x/4x (SHT30/31/35, SHT40/41/45) heater to evaporate moisture or condensation from the sensor membrane.",
    heatNow: "Heat Now",
    heating: "Heating...",
    cooling: "Cooling down...",
    heaterDuration: "Heating Duration",
    tipHeaterDuration: "Duration of heating in seconds (recommended: 5-20s).",
    heaterAuto: "Automatic De-condensation",
    tipHeaterAuto: "Automatically activates heating according to a schedule or upon high humidity.",
    heaterMode: "Trigger Mode",
    tipHeaterMode: "Select whether heating triggers on schedule, humidity threshold, or both.",
    heaterModeSchedule: "Schedule (Fixed Time)",
    heaterModeThreshold: "Humidity Threshold (> X%)",
    heaterModeBoth: "Both (Schedule & Threshold)",
    heaterTime: "Heating Time",
    tipHeaterTime: "Time (HH:MM) when heating starts at night to clear condensation.",
    heaterThreshold: "Humidity Threshold (%)",
    tipHeaterThreshold: "Trigger heating when relative humidity reaches or exceeds this value.",
    heaterCooldown: "Lockout / Cooldown (min)",
    tipHeaterCooldown: "Minimum pause between two automatic heating cycles to prevent continuous loops.",
    heaterStarted: "Sensor heating activated",
    heaterFailed: "Could not activate heater",
    heaterSensorOffline: "Sensor not found or offline",
    heaterCompleted: "Heating completed, sensor cooling down",
  },
  // MARK: french
  fr: {
    dashboard: "Tableau de bord", timer: "Minuterie", schedule: "Programme",
    settings: "Paramètres", system: "Système", emergency: "ARRÊT D'URGENCE",
    emergencyRelease: "Relâcher l'urgence", temperature: "Température",
    humidity: "Humidité", soilMoisture: "Humidité du sol",
    rainPast: "Précipitation", rainForecast: "Prévisions",
    channels: "Canaux", sensors: "Capteurs", network: "Réseau",
    weather: "Météo", logic: "Logique", automation: "Automatisation", mqtt: "MQTT",
    on: "ON", off: "OFF", save: "Enregistrer", cancel: "Annuler", close: "Fermer",
    pinmap: "Broches", pinMapTitle: "Plan des broches GPIO ESP32-WROOM",
    pinMapType: "Type", pinMapStatus: "Statut / Affectation",
    pinMapUnused: "Aucune broche affectée",
    start: "Démarrer", stop: "Arrêter", duration: "Durée", min: "min",
    enabled: "Activé", disabled: "Désactivé", name: "Nom",
    type: "Type", valve: "Vanne", pump: "Pompe", action: "Action",
    relayPin: "Broche Relais", buttonPin: "Broche Bouton", ledPin: "Broche LED",
    maxRunTime: "Temps max (Minutes)", pumpAssignment: "Attribution Pompe",
    none: "Aucun", addChannel: "Ajouter Canal",
    removeChannel: "Supprimer Canal", saved: "Enregistré !",
    channelLabel: "Canal", sensorLabel: "Capteur", maxNineChannels: "Maximum 9 canaux",
    maxSixSensors: "Maximum 6 capteurs", minOneChannel: "Au moins 1 canal",
    tipSensorEnabled: "Si désactivé, ce capteur ne fournit aucune lecture et est ignoré dans la logique de contrôle.",
    reloadTitleUpdate: "Veuillez recharger la page pour mettre à jour le titre",
    espTime: "Heure ESP :",
    error: "Erreur", timerSettings: "Paramètres Minuterie",
    scheduleTime: "Heure de départ", selectChannels: "Sélectionner Canaux",
    startNow: "Démarrer", stopAll: "Tout arrêter",
    monday: "Lundi", tuesday: "Mardi", wednesday: "Mercredi",
    thursday: "Jeudi", friday: "Vendredi", saturday: "Samedi",
    sunday: "Dimanche", mon: "Lun", tue: "Mar", wed: "Mer", thu: "Jeu",
    fri: "Ven", sat: "Sam", sun: "Dim", active: "Actif", time: "Heure",
    edit: "Éditer", moveUp: "Monter", moveDown: "Descendre", deleteEntry: "Supprimer",
    hostname: "Nom d'hôte", ntpServer: "Serveur NTP", timezone: "Fuseau horaire",
    offlineMode: "Mode hors ligne", tipOfflineMode: "Désactive les tentatives de connexion WiFi au démarrage et démarre le point d'accès de manière persistante pour le contrôle local.",
    syncTime: "Synchroniser l'heure système", syncTimeBtn: "Synchroniser maintenant", syncTimeTip: "Aligne l'horloge de l'ESP32 sur l'heure système de votre navigateur/appareil ou NTP-Server.",
    timeSyncedNtp: "Heure synchronisée avec le serveur NTP !", timeSyncedManual: "Heure synchronisée avec le navigateur !",
    ssid: "SSID", password: "Mot de passe", connect: "Connecter",
    scanNetworks: "Scanner Réseaux", weatherService: "Service Météo",
    lastWeatherUpdate: "Dernière mise à jour",
    windSpeed: "Vitesse du vent",
    soilMoistureSim: "Humidité du sol (sim.)",
    soilTempSim: "Temp. du sol (sim.)",
    apiKey: "Clé API", latitude: "Latitude", longitude: "Longitude",
    apPassword: "Mot de passe AP",
    durationPast: "Heures Passées", durationForecast: "Heures Prévues",
    autoMode: "Mode Auto", considerRain: "Prendre en compte Précipitation",
    considerForecast: "Prendre en compte Prévision",
    precipitationThreshold: "Seuil Précipitation (mm)",
    forecastThreshold: "Seuil Prévision (mm)",
    considerSunset: "Prendre en compte Coucher Soleil",
    mqttEnabled: "MQTT Activé", mqttServer: "Serveur MQTT", mqttPort: "Port",
    mqttUser: "Utilisateur", mqttPassword: "Mot de passe",
    mqttTopic: "Préfixe Topic", mqttHA: "Découverte Home Assistant",
    mqttConnected: "Connecté", mqttDisconnected: "Déconnecté", notConnected: "Non connecté",
    restart: "Redémarrer", reset: "Réinitialisation Usine", downloadConfig: "Télécharger Config",
    uploadConfig: "Uploader Config", resetConfirm: "Vraiment réinitialiser tous les paramètres ?",
    restartConfirm: "Redémarrer l'ESP32 ?", confirm: "Confirmer",
    version: "Version", ip: "Adresse IP", gateway: "Passerelle", subnet: "Masque de sous-réseau", macAddr: "Adresse MAC", chipModel: "Modèle de puce",
    uptime: "Temps de fonctionnement", freeHeap: "RAM Libre", minFreeHeap: "RAM Libre Min", flashSize: "Flash",
    cpuTemp: "Température CPU", maxAllocHeap: "Bloc RAM max", flashSpeed: "Vitesse flash",
    flashMode: "Mode flash", resetReasonLabel: "Raison du redémarrage",
    rr_poweron: "Mise sous tension", rr_ext: "Broche externe", rr_sw: "Redémarrage logiciel",
    rr_panic: "Panique logicielle", rr_wdt: "Reset Watchdog",
    rr_deepsleep: "Sortie de veille prolongée", rr_brownout: "Chute de tension (Brownout)",
    rr_unknown: "Inconnu",
    cpuFreq: "Fréq CPU", filesystem: "Système de fichiers",
    sensorType: "Type de capteur", dataPin: "Broche Données", powerPin: "Broche Alim",
    i2cAddress: "Adresse I²C", addSensor: "Ajouter Capteur",
    removeSensor: "Supprimer Capteur", available: "Disponible",
    unavailable: "Indisponible", rebootRecommended: "Redémarrage recommandé",
    emergencyActive: "ARRÊT D'URGENCE ACTIF", wateringActive: "Arrosage actif",
    noSensors: "Aucun capteur configuré",
    refreshWeather: "Rafraîchir Météo", webserial: "WebSerial",
    pinWarning: "Avertissement Broche", pinInUse: "Broche déjà utilisée",
    wifiConnected: "WiFi connecté", signal: "Signal", wifi: "WiFi",
    log: "Historique", noLogEntries: "Aucun événement enregistré.",
    logChannel: "Canal", logStart: "Début", logEnd: "Fin",
    logDuration: "Durée", logOrigin: "Source", logDate: "Date",
    timerDuration: "Durée Minuterie (Minutes)", timerScheduled: "Départ programmé",
    soilMoistureMode: "Prendre en compte Humidité sol",
    soilMoistureThreshold: "Seuil Humidité sol (%)",
    frostProtection: "Protection Gel",
    frostTemperature: "Température Gel (°C)",
    frostValveProtection: "Ouvrir vannes sans pompe (Protection gel)",
    rainSensor: "Capteur de pluie",
    rainSensorPin: "Broche Capteur Pluie",
    rainSensorActiveHigh: "Capteur Pluie Actif Haut",
    useRainSensor: "Utiliser Capteur Pluie",
    nextSchedule: "Prochain programme", noSchedule: "Aucun programme actif",
    recentActivity: "Activité récente", noWeatherData: "Aucune donnée",
    customTz: "Fuseau Horaire Personnalisé (POSIX)",
    selectSensor: "Sélectionner capteur", noSensorAvailable: "Aucun capteur",
    soilSensorSelect: "Capteur Humidité Sol",
    tipSensor: "Sélectionnez le capteur à utiliser pour cette automatisation.",
    tipAction: "Les actions peuvent activer des relais (ex: éclairage). Pas de logique d'arrosage.",
    tipChannelType: "Vanne: Pour arroseurs/vannes. Nécessite une pompe si configurée.\nPompe: Pour pompe à eau activée automatiquement avec les vannes.\nAction: Commutation générale (éclairage, etc.) sans logique d'arrosage.",
    rainMin: "Valeur à sec (Min)",
    rainMax: "Valeur de pluie (Max)",
    tipRainMin: "La valeur analogique mesurée lorsque le capteur est sec.",
    tipRainMax: "La valeur analogique mesurée lorsque le capteur est sous la pluie (humide).",
    resetAllSchedules: "Tout effacer",
    resetSchedulesConfirmTitle: "Réinitialiser les programmes",
    resetSchedulesConfirmText: "Voulez-vous vraiment supprimer tous les programmes ? Cela réinitialisera toutes les heures et tous les jours.",
    tipStopValves: "Si activé : Éteindre manuellement une pompe fermera toutes ses vannes.",
    tipAutoMode: "Si activé, les programmes seront ignorés sous certaines conditions (pluie, gel).",
    tipRain: "Ignore l'arrosage si les précipitations mesurées dépassent le seuil.",
    tipForecast: "Ignore l'arrosage si les précipitations prévues dépassent le seuil.",
    tipSunset: "Démarrer l'arrosage après le coucher du soleil pour minimiser l'évaporation.",
    tipSoilMoisture: "Ignore l'arrosage si l'humidité du sol mesurée dépasse le seuil.",
    tipFrost: "Empêche l'arrosage par températures inférieures au seuil.",
    tipFrostValve: "Ouvre les vannes sans la pompe pendant le gel pour éviter le gel des tuyaux.",
    tipRainSensor: "Ignore automatiquement l'arrosage en cas de pluie. Prend en charge les capteurs numériques (GPIO) et analogiques (comparaison de seuil).",
    tipPump: "Assigne une pompe à cette vanne qui sera activée automatiquement.",
    tipMaxRunTime: "Temps de fonctionnement maximum en minutes (sécurité).",
    tipEnabled: "Si désactivé, ce canal est ignoré dans les programmes/minuteries.",
    tipTimerDuration: "Durée en minutes pendant laquelle chaque circuit sera arrosé.",
    tipTimerScheduled: "Si activé, la minuterie démarre automatiquement à l'heure définie.",
    tipHostname: "Nom de l'ESP32 sur le réseau (mDNS). Accessible via http://nom.local",
    tipNtp: "Serveur de temps pour la synchronisation automatique.",
    tipTimezone: "Fuseau horaire (POSIX) pour le calcul correct de l'heure.",
    tipWeatherService: "Service météo pour les données de précipitations.",
    tipMqtt: "Serveur MQTT pour l'intégration domotique.",
    tipMqttHA: "Détection automatique par Home Assistant via MQTT Discovery.",
    tipRelayPin: "Broche pour le relais. Doit être une sortie (pas 34-39).",
    tipButtonPin: "Broche pour le bouton physique (34-39 nécessitent une résistance).",
    tipLedPin: "Broche pour la LED de statut.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Fermer vannes avec pompe", stopValvesTip: "Si actif, toutes les vannes seront fermées lorsque la pompe associée est arrêtée manuellement.",
    startPumpOnValveStart: "Démarrer pompe avec vannes", startPumpTip: "Si actif, la pompe associée sera démarrée automatiquement lorsqu'une vanne est ouverte.",
    timing: "Timing & Retards",
    pumpsAutoSwitched: "Pompes commutées automatiquement",
    emergencyActivated: "ARRÊT D'URGENCE Activé",
    emergencyReleased: "ARRÊT D'URGENCE Relâché",
    actions: "Actions",
    originManual: "Manuel", originTimer: "Minuterie", originTimetable: "Programme",
    originWeb: "Interface Web", originButton: "Bouton physique", originMqtt: "MQTT",
    scheduleAction: "Programme", pleaseSelectChannel: "Veuillez sélectionner un canal.",
    pleaseSelectTime: "Veuillez sélectionner une heure.",
    appTitle: "Arroseur de Jardin", emergencyBannerText: "ARRÊT D'URGENCE ACTIF - Tous les canaux bloqués",
    total: "Total", step: "Étape", end: "Fin", activeSince: "actif depuis",
    today: "Aujourd'hui", tomorrow: "Demain", day: "Jour", toggleAll: "Tout basculer",
    noCircuits: "Aucun circuit", logSubtitle: "Événements d'arrosage ({count} événements)",
    clearLog: "Effacer l'historique",
    clearLogConfirmTitle: "Effacer l'historique",
    clearLogConfirmText: "Voulez-vous vraiment effacer tout l'historique d'arrosage ? Cette action est irréversible.",
    tipSchedule: "Le programme démarre automatiquement les jours activés.",
    emergencyAct: "Urgence (On)", emergencyRel: "Urgence (Off)",
    scheduled: "Programmé", timerScheduledText: "Minuterie programmée",
    addSchedule: "Ajouter un nouveau calendrier", deleteSchedule: "Supprimer le calendrier",
    scheduleTitle: "Calendrier", days: "Jours", everyDay: "chaque jour", daily: "Tous les jours", weekdays: "Lun-Ven", weekend: "Sam-Dim", noDays: "Aucun jour",
    channelDelay: "Délai entre zones (sec)", tipChannelDelay: "Temps en secondes pendant lequel le système fait une pause entre deux zones.",
    seasonalAdjust: "Ajustement Saisonnier (%)", tipSeasonalAdjust: "Multiplicateur en pourcentage pour la durée de toutes les zones (100% par défaut).",
    pumpLeadTime: "Avance de la pompe (sec)", tipPumpLeadTime: "La pompe démarre X secondes avant que la vanne ne s'ouvre pour accumuler de la pression.",
    pumpLagTime: "Retard de la pompe (sec)", tipPumpLagTime: "La pompe continue de fonctionner pendant X secondes après la fermeture de la vanne.",
    waterRestrictionsTitle: "Restrictions",
    waterRestrictionEnable: "Activer les restrictions",
    waterRestrictionBehavior: "Comportement pendant l'arrosage actif",
    tipWaterRestriction: "Bloque l'arrosage automatique pendant les heures les plus chaudes de la journée pour éviter l'évaporation et les brûlures des plantes.",
    waterRestrictionAbort: "Interrompre immédiatement les cycles",
    waterRestrictionFinish: "Laisser les cycles se terminer",
    waterRestrictionStartHour: "Début restriction",
    waterRestrictionEndHour: "Fin restriction",
    waterRestrictionTempThreshold: "Seuil de température (°C)",
    waterRestrictionTempSource: "Source de température",
    waterRestrictionWarnManual: "Avertissement lors de l'arrosage manuel",
    tipWaterRestrictionWarnManual: "Affiche un avertissement de confirmation lors d'une tentative d'arrosage manuel pendant les heures de restriction.",
    waterRestrictionWarnTitle: "Restriction d'eau active !",
    waterRestrictionWarnManualMsg: "Une restriction d'eau est actuellement active (limites de température ou d'horaires dépassées). Voulez-vous quand même lancer l'arrosage manuel ?",
    startAnyway: "Démarrer quand même",
    tempSourceAuto: "Automatique (Capteur avec repli météo)",
    tempSourceWeather: "Service météo",
    tempSourceSensor: "Capteur local",
    serialTimestamps: "Horodatage",
    serialAutoscroll: "Défilement auto",
    serialExport: "Exporter",
    serialClear: "Effacer",
    serialBack: "Retour",
    serialConnecting: "Connexion...",
    serialConnected: "Connecté",
    serialDisconnected: "Déconnecté",
    serialOpenNewTab: "Ouvrir dans un nouvel onglet",
    weatherEnabled: "Activer le service météo",
    tipWeatherEnabled: "Récupérer les données météo, les afficher sur le tableau de bord et les utiliser dans la logique d'arrosage.",
    weatherShowForecast: "Afficher les prévisions météo",
    tipWeatherShowForecast: "Afficher une carte avec la température, la probabilité de pluie et l'icône météo sur le tableau de bord.",
    weatherForecast: "Météo actuelle & Prévisions",
    rainRisk: "Probabilité de pluie",
    weatherModel: "Modèle Météo",
    tipWeatherModel: "Modèle de prévision spécifique pour Open-Meteo. 'Auto' (Best Match) sélectionne automatiquement le modèle le plus approprié pour l'emplacement.",
    precipitationProbabilityForecast: "Seuil de probabilité de pluie (%)",
    tipPrecipitationProbabilityForecast: "Ignore l'arrosage uniquement si la probabilité de pluie prévue est supérieure à ce seuil.",
    considerForecastProbability: "Prendre en compte la probabilité de pluie",
    tipForecastProbability: "Ignore l'arrosage uniquement si la probabilité de pluie prévue est supérieure au seuil.",
    sunsetTime: "Coucher du soleil",
    source: "Source",
    sensor: "Capteur",
    selectFile: "Choisir un fichier...",
    w_clear: "Clair",
    w_partly_cloudy: "Partiellement nuageux",
    w_cloudy: "Nuageux",
    w_fog: "Brouillard",
    w_drizzle: "Bruine",
    w_rain: "Pluie",
    w_snow: "Neige",
    w_rain_showers: "Averses de pluie",
    w_thunderstorm: "Orage",
    builtBy: "Développé par",
    creditsLicense: "GPLv3 Licence · Open Source",
    creditsViewSource: "Code source sur GitHub",
    soilMin: "Valeur à sec (Min)",
    soilMax: "Valeur humide (Max)",
    tipSoilMin: "La valeur analogique mesurée dans un sol sec (ou dans l'air). Des valeurs plus élevées indiquent un sol plus sec.",
    tipSoilMax: "La valeur analogique mesurée dans un sol très humide (ou dans un verre d'eau). Des valeurs plus basses indiquent un sol plus humide.",
    tipPowerPin: "(Optionnel) Broche GPIO pour alimenter le capteur. Laisser vide (-1) si alimenté en continu. Activée uniquement pendant la mesure pour éviter la corrosion.",
    offset: "Décalage (Offset)",
    tempOffset: "Offset Température (°C)",
    humOffset: "Offset Humidité (%)",
    pressOffset: "Offset Pression (hPa)",
    soilOffset: "Offset Humidité Sol (%)",
    rainOffset: "Offset Pluie (%)",
    tipOffset: "Valeur de correction (offset) ajoutée ou soustraite aux mesures (ex. 1.5 ou -2.0).",
    calibrate: "Étalonner",
    calibTitle: "Étalonnage capteur (Humidité du sol / Pluie)",
    calibRawValue: "Valeur brute ADC actuelle",
    calibMinWet: "Seuil humide (dans l'eau / 100 %)",
    calibMaxDry: "Seuil sec (dans l'air / 0 %)",
    calibMoisturePreview: "Humidité calculée",
    calibReset: "Réinitialiser Min/Max",
    calibApplyWet: "Définir valeur actuelle comme humide",
    calibApplyDry: "Définir valeur actuelle comme sèche",
    calibApplyBoth: "Appliquer et enregistrer",
    calibInstructions: "Guide d'étalonnage:",
    calibStep1: "Tenir le capteur sec dans l'air -> stabiliser -> 'Définir valeur actuelle comme sèche'.",
    calibStep2: "Immerger le capteur dans un verre d'eau -> 'Définir valeur actuelle comme humide'.",
    calibStep3: "Cliquer sur 'Appliquer et enregistrer' pour sauvegarder dans l'ESP32.",
    calibAppliedSuccess: "Valeurs d'étalonnage enregistrées avec succès !",
    calibInvalidPin: "Veuillez d'abord sélectionner une broche de données (GPIO) valide pour le capteur.",
    powerConstant: "Alimentation continue (sans broche d'alim)",
    powerNotUsed: "Alim: non connectée",
    setupNewWifi: "Configurer un nouveau WiFi...",
    autoRebootEnabled: "Activer le redémarrage quotidien",
    autoRebootHour: "Heure de redémarrage",
    tipAutoReboot: "Redémarre automatiquement l'ESP32 quotidiennement à une heure spécifiée (sauf si l'arrosage est actif ou un programme est imminent) pour éviter la fragmentation de la mémoire.",
    buttonLock: "Verrouillage (boutons physiques)",
    tipButtonLock: "Verrouille complètement la commande manuelle via les boutons physiques de l'appareil. En mode d'arrêt d'urgence, une pression longue (3 secondes) annule toujours l'arrêt d'urgence.",
    statusLedEnabled: "Activer la LED d'état",
    tipStatusLedEnabled: "Active la LED d'état globale pour afficher l'état du système (OTA, connexion WiFi, arrêt d'urgence, arrosage actif, heartbeat).",
    statusLedPin: "Broche LED d'état (GPIO)",
    maxLogEntries: "Entrées de journal maximales",
    tipMaxLogEntries: "Nombre maximum d'entrées de journal à afficher/conserver (1-60).",
    appName: "Nom de l'application",
    backupWarningTitle: "Réinitialisation d'usine",
    backupWarningText: "Attention : cela supprimera définitivement tous les paramètres. Voulez-vous télécharger une sauvegarde de votre configuration avant de continuer ?",
    downloadBackup: "Télécharger la sauvegarde",
    proceedReset: "Réinitialiser",
    activeLevel: "Niveau actif",
    tipActiveLevel: "Détermine le niveau logique actif pour la pluie : Active-Low (le signal descend à 0V en cas de pluie) ou Active-High (le signal monte à 3.3V en cas de pluie).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280 : Température & humidité de l'air (BME280 aussi pression).\nSOIL_ANALOG/CAPACITIVE : Humidité du sol (placé dans le sol).\nDS18B20 : Température du sol.\nRAIN_ANALOG/DIGITAL : Pluie/précipitations directes (exposé au ciel).",
    tipDataPin: "La broche GPIO de l'ESP32 connectée à la ligne de données du capteur.",
    tipI2cAddress: "L'adresse I²C du capteur (ex. 0x76 ou 0x44). Si vide (-1), la valeur par défaut de la bibliothèque est utilisée.",
    rainSensorThreshold: "Seuil du capteur de pluie (%)",
    unknown: "Inconnu",
    inactive: "Inactif",
    scanning: "Recherche de réseaux...",
    noNetworks: "Aucun réseau trouvé",
    scanFailed: "Échec de la recherche",
    pinmapLoadError: "Échec du chargement du plan de brochage",
    rr_POWERON_RESET: "Démarrage sous tension",
    rr_SW_RESET: "Redémarrage logiciel",
    rr_OWDT_RESET: "Réinitialisation chien de garde",
    rr_DEEPSLEEP_RESET: "Réveil du sommeil profond",
    rr_SDIO_RESET: "Réinitialisation SDIO",
    rr_TG0WDT_SYS_RESET: "Réinitialisation timer watchdog",
    rr_TG1WDT_SYS_RESET: "Réinitialisation timer watchdog",
    rr_RTCWDT_SYS_RESET: "Réinitialisation RTC watchdog",
    rr_INTRUSION_RESET: "Réinitialisation intrusion",
    rr_TGWDT_CPU_RESET: "Réinitialisation CPU watchdog",
    rr_SW_CPU_RESET: "Réinitialisation logicielle CPU",
    rr_RTCWDT_CPU_RESET: "Réinitialisation RTC CPU",
    rr_RTCWDT_BROWN_OUT_RESET: "Chute de tension (Brownout)",
    rr_RTCWDT_RTC_RESET: "Réinitialisation RTC",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Section",
    diffParam: "Paramètre",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Débitmètre",
    flowSensorLong: "Capteur de débit & Débitmètre",
    flowRate: "Débit d'eau",
    todayVolume: "Aujourd'hui",
    sessionVolume: "Session en cours",
    totalVolume: "Volume total",
    pulsesPerLiter: "Impulsions / Litre (Facteur K)",
    tipPulsesPerLiter: "Facteur de calibrage du capteur de débit en impulsions par litre (ex. 450 pour YF-S201).",
    minFlowThreshold: "Seuil de débit minimal (L/min)",
    tipMinFlowThreshold: "Débit minimal requis pour enregistrer un écoulement d'eau.",
    leakProtection: "Protection fuite & rupture de tuyau",
    tipLeakProtection: "Déclenche l'arrêt d'urgence si un débit d'eau est mesuré sans aucune vanne ouverte (rupture ou fuite).",
    leakNoDemandTimeout: "Délai de fuite sans vanne (sec)",
    tipLeakNoDemandTimeout: "Délai en secondes pendant lequel un écoulement sans vanne est toléré avant coupure d'urgence.",
    dryRunProtection: "Protection contre la marche à sec",
    tipDryRunProtection: "Déclenche l'arrêt d'urgence si une pompe tourne sans débit d'eau détecté (citerne vide ou désamorcée).",
    dryRunTimeout: "Délai de marche à sec pompe (sec)",
    tipDryRunTimeout: "Délai en secondes sans débit pendant la marche de la pompe avant coupure de sécurité.",
    resetFlow: "Réinitialiser compteurs",
    resetFlowToday: "Réinitialiser aujourd'hui",
    resetFlowTotal: "Réinitialiser total",
    resetFlowTodayConfirm: "Voulez-vous réinitialiser le volume d'eau du jour à 0 ?",
    resetFlowTotalConfirm: "Voulez-vous réinitialiser le volume total cumulé à 0 ?",
    leakAlertUnintended: "FUITE DÉTECTÉE : Écoulement sans vanne ouverte !",
    leakAlertDryRun: "MARCHE À SEC : Pompe active sans écoulement d'eau !",
    enableFlowLogic: "Activer la logique de débit",
    tipEnableFlowLogic: "Si activé, la logique suivante du capteur de débit est appliquée.",
    synchronousWatering: "Arrosage synchrone (mode parallèle)",
    tipSynchronousWatering: "Si activé, toutes les voies sélectionnées s'ouvrent simultanément et s'arrêtent individuellement après leur durée. Sinon, elles fonctionnent l'une après l'autre (séquentiel).",
    shtHeater: "Chauffage du capteur (anti-condensation)",
    tipShtHeater: "Active le chauffage interne du SHT3x/4x (SHT30/31/35, SHT40/41/45) pour évaporer l'humidité ou la condensation sur la membrane du capteur.",
    heatNow: "Chauffer maintenant",
    heating: "Chauffage...",
    cooling: "Refroidissement...",
    heaterDuration: "Durée de chauffe",
    tipHeaterDuration: "Durée de chauffage en secondes (recommandé : 5-20s).",
    heaterAuto: "Anti-condensation automatique",
    tipHeaterAuto: "Active automatiquement le chauffage selon un horaire ou en cas d'humidité élevée.",
    heaterMode: "Mode de déclenchement",
    tipHeaterMode: "Choisissez si le chauffage se déclenche par horaire, par seuil d'humidité ou les deux.",
    heaterModeSchedule: "Horaire (heure fixe)",
    heaterModeThreshold: "Seuil d'humidité (> X%)",
    heaterModeBoth: "Les deux (horaire & seuil)",
    heaterTime: "Heure de chauffe",
    tipHeaterTime: "Heure (HH:MM) à laquelle le chauffage démarre la nuit pour éliminer la condensation.",
    heaterThreshold: "Seuil d'humidité (%)",
    tipHeaterThreshold: "Déclencher le chauffage lorsque l'humidité relative atteint ou dépasse cette valeur.",
    heaterCooldown: "Temps d'attente / Cooldown (min)",
    tipHeaterCooldown: "Pause minimale entre deux cycles de chauffage automatiques pour éviter les boucles continues.",
    heaterStarted: "Chauffage du capteur activé",
    heaterFailed: "Impossible d'activer le chauffage",
    heaterSensorOffline: "Capteur introuvable ou hors ligne",
    heaterCompleted: "Chauffage terminé, refroidissement du capteur",
  },
  // MARK: spanish
  es: {
    dashboard: "Panel de control",
    timer: "Temporizador",
    schedule: "Programación",
    settings: "Ajustes",
    system: "Sistema",
    emergency: "PARADA DE EMERGENCIA",
    emergencyRelease: "Desbloquear emergencia",
    temperature: "Temperatura",
    humidity: "Humedad",
    soilMoisture: "Humedad del suelo",
    rainPast: "Precipitación",
    rainForecast: "Pronóstico",
    channels: "Canales",
    sensors: "Sensores",
    network: "Red",
    weather: "Clima",
    logic: "Lógica",
    automation: "Automatización",
    mqtt: "MQTT",
    on: "ENCENDIDO",
    off: "APAGADO",
    save: "Guardar",
    cancel: "Cancelar",
    close: "Cerrar",
    pinmap: "Distribución de pines",
    pinMapTitle: "Mapa de pines GPIO ESP32-WROOM",
    pinMapType: "Tipo",
    pinMapStatus: "Estado / Asignación",
    pinMapUnused: "Sin pines asignados",
    start: "Iniciar",
    stop: "Detener",
    duration: "Duración",
    min: "min",
    enabled: "Activado",
    disabled: "Desactivado",
    name: "Nombre",
    type: "Tipo",
    valve: "Válvula",
    pump: "Bomba",
    action: "Acción",
    relayPin: "Pin de relé",
    buttonPin: "Pin de botón",
    ledPin: "Pin de LED",
    maxRunTime: "Tiempo máx. de ejecución (minutos)",
    pumpAssignment: "Asignación de bomba",
    none: "Ninguno",
    addChannel: "Añadir canal",
    removeChannel: "Eliminar canal",
    saved: "¡Guardado!",
    channelLabel: "Canal",
    sensorLabel: "Sensor",
    maxNineChannels: "Máximo 9 canales posibles",
    maxSixSensors: "Máximo 6 sensores posibles",
    minOneChannel: "Se requiere al menos un canal",
    tipSensorEnabled: "Activar o desactivar este sensor",
    reloadTitleUpdate: "Recargar para actualizar títulos",
    espTime: "Hora del ESP",
    error: "Error",
    timerSettings: "Ajustes del temporizador",
    scheduleTime: "Hora de inicio",
    selectChannels: "Seleccionar canales",
    startNow: "Iniciar ahora",
    stopAll: "Detener todo",
    monday: "Lunes",
    tuesday: "Martes",
    wednesday: "Miércoles",
    thursday: "Jueves",
    friday: "Viernes",
    saturday: "Sábado",
    sunday: "Domingo",
    mon: "Lunes",
    tue: "Martes",
    wed: "Miércoles",
    thu: "Jueves",
    fri: "Viernes",
    sat: "Sábado",
    sun: "Domingo",
    active: "Activo",
    time: "Hora",
    edit: "Editar",
    moveUp: "Mover arriba",
    moveDown: "Mover abajo",
    deleteEntry: "Eliminar",
    hostname: "Nombre de host",
    ntpServer: "Servidor NTP",
    timezone: "Zona horaria",
    offlineMode: "Modo sin conexión",
    tipOfflineMode: "Desactiva los intentos de conexión WiFi al iniciar y mantiene activo el punto de acceso de forma permanente para control local.",
    syncTime: "Sincronizar hora del sistema",
    syncTimeBtn: "Sincronizar ahora",
    syncTimeTip: "Sincroniza el reloj del ESP32 con la hora del navegador o del servidor NTP.",
    timeSyncedNtp: "¡Hora sincronizada con éxito con el servidor NTP!",
    timeSyncedManual: "¡Hora sincronizada con éxito con el navegador!",
    ssid: "SSID",
    password: "Contraseña",
    connect: "Conectar",
    scanNetworks: "Buscar redes",
    weatherService: "Servicio meteorológico",
    lastWeatherUpdate: "Última actualización",
    windSpeed: "Velocidad del viento",
    soilMoistureSim: "Humedad del suelo (sim.)",
    soilTempSim: "Temperatura del suelo (sim.)",
    apiKey: "Clave API",
    latitude: "Latitud",
    longitude: "Longitud",
    apPassword: "Contraseña del AP",
    durationPast: "Lluvia pasada (horas)",
    durationForecast: "Pronóstico lluvia (horas)",
    autoMode: "Modo automático",
    considerRain: "Considerar lluvia",
    considerForecast: "Considerar previsión",
    precipitationThreshold: "Umbral de precipitación (mm)",
    forecastThreshold: "Umbral de previsión (mm)",
    considerSunset: "Considerar puesta de sol",
    mqttEnabled: "MQTT habilitado",
    mqttServer: "Broker",
    mqttPort: "Puerto",
    mqttUser: "Usuario",
    mqttPassword: "Contraseña",
    mqttTopic: "Prefijo de tema",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Conectado",
    mqttDisconnected: "Desconectado",
    notConnected: "No conectado",
    restart: "Reiniciar",
    reset: "Restablecimiento de fábrica",
    downloadConfig: "Descargar configuración",
    uploadConfig: "Subir configuración",
    resetConfirm: "¿Realmente deseas restablecer todos los ajustes?",
    restartConfirm: "¿Reiniciar ESP32?",
    confirm: "Confirmar",
    version: "Versión",
    ip: "Dirección IP",
    gateway: "Puerta de enlace",
    subnet: "Máscara de subred",
    macAddr: "Dirección MAC",
    chipModel: "Modelo de chip",
    uptime: "Tiempo de actividad",
    freeHeap: "Memoria libre (Heap)",
    minFreeHeap: "RAM libre mín.",
    flashSize: "Tamaño de memoria Flash",
    cpuTemp: "Temperatura de CPU",
    maxAllocHeap: "Bloque libre más grande",
    flashSpeed: "Frecuencia Flash",
    flashMode: "Modo Flash",
    resetReasonLabel: "Causa del último inicio",
    rr_poweron: "Encendido inicial (Power-On)",
    rr_ext: "Pin de reset externo",
    rr_sw: "Reinicio por software",
    rr_panic: "Excepción / Pánico del kernel",
    rr_wdt: "Reinicio por Watchdog",
    rr_deepsleep: "Reactivación de suspensión profunda",
    rr_brownout: "Caída de tensión (Brownout)",
    rr_unknown: "Desconocido",
    cpuFreq: "Frecuencia de CPU",
    filesystem: "Sistema de archivos",
    sensorType: "Tipo de sensor",
    dataPin: "Pin de datos",
    powerPin: "Pin de alimentación",
    i2cAddress: "Dirección I2C",
    addSensor: "Añadir sensor",
    removeSensor: "Eliminar sensor",
    available: "Disponible",
    unavailable: "No disponible",
    rebootRecommended: "Reinicio recomendado",
    emergencyActive: "PARADA DE EMERGENCIA ACTIVA",
    wateringActive: "Riego activo",
    noSensors: "No hay sensores configurados",
    refreshWeather: "Actualizar clima",
    webserial: "WebSerial",
    pinWarning: "Advertencia de pin",
    pinInUse: "Pin ya ocupado",
    wifiConnected: "Conectado",
    signal: "Señal",
    wifi: "WiFi",
    log: "Historial",
    noLogEntries: "Aún no se han registrado eventos de riego.",
    logChannel: "Canal",
    logStart: "Inicio",
    logEnd: "Fin",
    logDuration: "Duración",
    logOrigin: "Origen",
    logDate: "Fecha",
    timerDuration: "Duración del temporizador (minutos)",
    timerScheduled: "Inicio programado",
    soilMoistureMode: "Considerar humedad del suelo",
    soilMoistureThreshold: "Umbral de humedad del suelo (%)",
    frostProtection: "Protección contra heladas",
    frostTemperature: "Temperatura de helada (°C)",
    frostValveProtection: "Protección antihielo de válvulas (abrir válvulas sin bomba)",
    rainSensor: "Sensor de lluvia",
    rainSensorPin: "Pin GPIO del sensor de lluvia",
    rainSensorActiveHigh: "Sensor de lluvia Active-High",
    useRainSensor: "Usar sensor de lluvia",
    nextSchedule: "Próxima programación",
    noSchedule: "Ninguna programación activa",
    recentActivity: "Actividad reciente",
    noWeatherData: "Sin datos",
    customTz: "Zona horaria personalizada (POSIX)",
    selectSensor: "Seleccionar sensor",
    noSensorAvailable: "No hay sensores disponibles",
    soilSensorSelect: "Sensor de suelo",
    tipSensor: "Selecciona el sensor para medir este canal",
    tipAction: "Acción",
    tipChannelType: "Tipo de canal (bomba o válvula)",
    rainMin: "Lluvia mín.",
    rainMax: "Lluvia máx.",
    tipRainMin: "Cantidad mínima de lluvia para retrasar",
    tipRainMax: "Cantidad de lluvia para saltar riego por completo",
    resetAllSchedules: "Restablecer programaciones",
    resetSchedulesConfirmTitle: "Restablecer programaciones",
    resetSchedulesConfirmText: "¿Seguro que deseas eliminar todas las programaciones? Se restablecerán todos los horarios y días.",
    tipStopValves: "Si está activado: al apagar manualmente una bomba se cerrarán automáticamente todas las válvulas asociadas.",
    tipAutoMode: "Si está activado, las programaciones se omitirán en ciertas condiciones (lluvia, helada, humedad del suelo).",
    tipRain: "Omite el riego si la precipitación medida supera el umbral.",
    tipForecast: "Omite el riego si la precipitación prevista supera el umbral.",
    tipSunset: "Inicia el riego solo después de la puesta del sol para minimizar la evaporación.",
    tipSoilMoisture: "Omite el riego si la humedad del suelo supera el umbral. Requiere un sensor calibrado.",
    tipFrost: "Evita regar a temperaturas inferiores al umbral para evitar daños por congelación.",
    tipFrostValve: "Abre las válvulas sin encender la bomba durante heladas para evitar la congelación de tuberías.",
    tipRainSensor: "Omite automáticamente el riego cuando se detecta lluvia. Admite sensores digitales y analógicos.",
    tipPump: "Asigna una bomba a esta válvula que se activará automáticamente de forma conjunta.",
    tipMaxRunTime: "Tiempo máximo de funcionamiento en minutos. Protección de seguridad contra funcionamiento continuo accidental.",
    tipEnabled: "Si está desactivado, este canal se omite en programaciones y temporizador. El control manual sigue disponible.",
    tipTimerDuration: "Duración en minutos que se regará secuencialmente cada circuito seleccionado.",
    tipTimerScheduled: "Si está activado, el temporizador se inicia automáticamente a la hora configurada.",
    tipHostname: "Nombre del ESP32 en la red (mDNS). Accesible en http://hostname.local",
    tipNtp: "Servidor de hora para sincronización horaria automática.",
    tipTimezone: "Zona horaria en formato POSIX para el cálculo correcto de la hora local.",
    tipWeatherService: "Selecciona tu proveedor de datos meteorológicos.",
    tipMqtt: "Broker MQTT para integración en sistemas domóticos como Home Assistant.",
    tipMqttHA: "Detección automática por Home Assistant mediante MQTT Discovery.",
    tipRelayPin: "Pin GPIO para el módulo de relé. Debe ser un pin de salida. Dejar vacío o -1 para desactivar.",
    tipButtonPin: "Pin GPIO para el botón físico. Pines solo entrada (34-39) requieren resistencia externa.",
    tipLedPin: "Pin GPIO para el LED de estado. Parpadea durante riego automático, fijo en manual.",
    pumpAssigned: "vía",
    stopValvesOnPumpStop: "Cerrar válvulas al parar bomba",
    stopValvesTip: "Si está activo, todas las válvulas se cerrarán cuando la bomba asociada se detenga manualmente.",
    startPumpOnValveStart: "Encender bomba con válvulas",
    startPumpTip: "Si está activo, la bomba asignada se encenderá automáticamente cuando se abra una válvula.",
    timing: "Tiempos y retardos",
    pumpsAutoSwitched: "Las bombas se activan automáticamente",
    emergencyActivated: "PARADA DE EMERGENCIA Activada",
    emergencyReleased: "PARADA DE EMERGENCIA Desbloqueada",
    actions: "Acciones",
    originManual: "Manual",
    originTimer: "Temporizador",
    originTimetable: "Horario",
    originWeb: "Web UI",
    originButton: "Botón físico",
    originMqtt: "MQTT",
    scheduleAction: "Planificar",
    pleaseSelectChannel: "Por favor selecciona al menos un canal.",
    pleaseSelectTime: "Por favor selecciona una hora.",
    appTitle: "Sistema de riego para jardín",
    emergencyBannerText: "¡PARADA DE EMERGENCIA ACTIVA! Todas las válvulas y bombas están apagadas.",
    total: "Total",
    step: "Paso",
    end: "Fin",
    activeSince: "Activo desde",
    today: "Hoy",
    tomorrow: "Mañana",
    day: "Día",
    toggleAll: "Alternar todos",
    noCircuits: "Sin circuitos",
    logSubtitle: "Eventos de riego ({count} eventos)",
    clearLog: "Borrar historial",
    clearLogConfirmTitle: "Borrar historial",
    clearLogConfirmText: "¿Realmente deseas borrar todo el historial de riego? Esta acción no se puede deshacer.",
    tipSchedule: "La programación inicia automáticamente en los días habilitados a la hora seleccionada.",
    emergencyAct: "Emergencia (Encendida)",
    emergencyRel: "Emergencia (Apagada)",
    scheduled: "Programado",
    timerScheduledText: "Temporizador programado",
    addSchedule: "Añadir nueva programación",
    deleteSchedule: "Eliminar programación",
    scheduleTitle: "Programación",
    days: "Días",
    everyDay: "cada día",
    daily: "Diario",
    weekdays: "Lun-Vie",
    weekend: "Sáb-Dom",
    noDays: "Sin días",
    channelDelay: "Pausa entre zonas (seg)",
    tipChannelDelay: "Tiempo en segundos que el sistema espera entre dos zonas consecutivas.",
    seasonalAdjust: "Ajuste estacional (%)",
    tipSeasonalAdjust: "Multiplicador porcentual para la duración de todas las zonas (por defecto 100%).",
    pumpLeadTime: "Tiempo previo de bomba (seg)",
    tipPumpLeadTime: "La bomba arranca X segundos antes de abrirse la válvula para generar presión.",
    pumpLagTime: "Tiempo posterior de bomba (seg)",
    tipPumpLagTime: "La bomba continúa funcionando X segundos después de cerrarse la válvula.",
    waterRestrictionsTitle: "Restricciones horarias",
    waterRestrictionEnable: "Activar restricciones por escasez de agua",
    waterRestrictionBehavior: "Comportamiento durante riego activo",
    tipWaterRestriction: "Bloquea el riego automático en las horas más cálidas del día para evitar evaporación y quemaduras.",
    waterRestrictionAbort: "Cancelar ciclos activos inmediatamente",
    waterRestrictionFinish: "Permitir finalizar ciclos activos",
    waterRestrictionStartHour: "Inicio de restricción",
    waterRestrictionEndHour: "Fin de restricción",
    waterRestrictionTempThreshold: "Umbral de temperatura (°C)",
    waterRestrictionTempSource: "Fuente de temperatura",
    waterRestrictionWarnManual: "Aviso en riego manual",
    tipWaterRestrictionWarnManual: "Muestra una advertencia de confirmación al intentar regar manualmente durante las horas de restricción activas.",
    waterRestrictionWarnTitle: "¡Restricción de agua activa!",
    waterRestrictionWarnManualMsg: "Actualmente hay una restricción de agua activa (límites de temperatura u horario superados). ¿Deseas iniciar el riego manual de todos modos?",
    startAnyway: "Iniciar de todos modos",
    tempSourceAuto: "Automático (Sensor con reserva meteorológica)",
    tempSourceWeather: "Servicio meteorológico",
    tempSourceSensor: "Sensor local",
    serialTimestamps: "Marcas de tiempo",
    serialAutoscroll: "Desplazamiento automático",
    serialExport: "Exportar salida",
    serialClear: "Borrar salida",
    serialBack: "Volver",
    serialConnecting: "Conectando a la consola...",
    serialConnected: "Consola serie conectada",
    serialDisconnected: "Consola desconectada",
    serialOpenNewTab: "Abrir en pestaña nueva",
    weatherEnabled: "Clima habilitado",
    tipWeatherEnabled: "Obtiene datos meteorológicos, los muestra en el panel y los aplica en la lógica.",
    weatherShowForecast: "Mostrar previsión meteorológica",
    tipWeatherShowForecast: "Muestra una tarjeta con temperatura, probabilidad de lluvia e icono en el panel.",
    weatherForecast: "Clima actual y previsión",
    rainRisk: "Probabilidad de lluvia",
    weatherModel: "Modelo meteorológico",
    tipWeatherModel: "Modelo de previsión específico para Open-Meteo. 'Auto' selecciona automáticamente el modelo más adecuado.",
    precipitationProbabilityForecast: "Umbral de probabilidad de lluvia (%)",
    tipPrecipitationProbabilityForecast: "Solo omite el riego si la probabilidad de lluvia prevista supera este umbral.",
    considerForecastProbability: "Considerar probabilidad de lluvia",
    tipForecastProbability: "Solo omite el riego si la probabilidad de lluvia prevista también supera el umbral.",
    sunsetTime: "Puesta de sol",
    source: "Fuente",
    sensor: "Sensor",
    selectFile: "Seleccionar archivo...",
    w_clear: "Cielo despejado",
    w_partly_cloudy: "Parcialmente nublado",
    w_cloudy: "Nublado",
    w_fog: "Niebla",
    w_drizzle: "Llovizna",
    w_rain: "Lluvia",
    w_snow: "Nieve",
    w_rain_showers: "Chubascos",
    w_thunderstorm: "Tormenta eléctrica",
    builtBy: "Desarrollado por",
    creditsLicense: "Licencia GPLv3 · Código abierto",
    creditsViewSource: "Ver código en GitHub",
    soilMin: "Valor seco (Mín)",
    soilMax: "Valor húmedo (Máx)",
    tipSoilMin: "El valor analógico medido con tierra seca (o en el aire). Valores más altos significan mayor sequedad.",
    tipSoilMax: "El valor analógico medido con tierra muy húmeda (o en agua). Valores más bajos significan mayor humedad.",
    tipPowerPin: "Pin GPIO opcional para alimentar el sensor. Dejar en (-1) si tiene corriente permanente. Se activa solo al medir para evitar corrosión.",
    offset: "Compensación (Offset)",
    tempOffset: "Compensación de temperatura (°C)",
    humOffset: "Compensación de humedad (%)",
    pressOffset: "Compensación de presión (hPa)",
    soilOffset: "Compensación de humedad del suelo (%)",
    rainOffset: "Compensación de lluvia (%)",
    tipOffset: "Valor de corrección sumado o restado a las lecturas (ej. 1.5 o -2.0).",
    calibrate: "Calibrar",
    calibTitle: "Calibración del sensor de humedad",
    calibRawValue: "Valor ADC actual",
    calibMinWet: "Húmedo (100% agua)",
    calibMaxDry: "Seco (0% aire)",
    calibMoisturePreview: "Humedad calculada",
    calibReset: "Restablecer valores",
    calibApplyWet: "Fijar valor húmedo",
    calibApplyDry: "Fijar valor seco",
    calibApplyBoth: "Guardar calibración",
    calibInstructions: "Guía de calibración:",
    calibStep1: "Sostén el sensor en aire seco -> espera a que se estabilice -> 'Fijar valor actual como seco'.",
    calibStep2: "Sumerge el sensor en un vaso de agua -> 'Fijar valor actual como húmedo'.",
    calibStep3: "Haz clic en 'Guardar calibración' para almacenarla directamente en el ESP32.",
    calibAppliedSuccess: "¡Valores de calibración guardados con éxito!",
    calibInvalidPin: "Por favor selecciona primero un pin de datos GPIO válido.",
    powerConstant: "Alimentación continua (sin pin de control)",
    powerNotUsed: "Alimentación: no conectada",
    setupNewWifi: "Configurar nueva red WiFi...",
    autoRebootEnabled: "Activar reinicio diario",
    autoRebootHour: "Hora del reinicio",
    tipAutoReboot: "Reinicia el ESP32 diariamente a la hora fijada (si no hay riego activo o próximo) para evitar la fragmentación de memoria.",
    buttonLock: "Bloqueo de botones físicos",
    tipButtonLock: "Bloquea el accionamiento manual mediante botones del dispositivo contra pulsaciones involuntarias. En parada de emergencia, 3s de pulsación prolongada la desbloquean.",
    statusLedEnabled: "Activar LED de estado",
    tipStatusLedEnabled: "Activa el LED de estado global para indicar el estado del sistema (OTA, WiFi, parada de emergencia, riego, latido).",
    statusLedPin: "Pin del LED de estado (GPIO)",
    maxLogEntries: "Entradas máximas de registro",
    tipMaxLogEntries: "Número máximo de registros a mostrar/almacenar (1-60).",
    appName: "Nombre de la aplicación",
    backupWarningTitle: "Restablecimiento de fábrica",
    backupWarningText: "Atención: esto borrará todos los ajustes de forma permanente. ¿Deseas descargar una copia de seguridad antes de continuar?",
    downloadBackup: "Descargar copia de seguridad",
    proceedReset: "Restablecer",
    activeLevel: "Nivel activo",
    tipActiveLevel: "Determina la lógica de lluvia: Active-Low (0V con lluvia) o Active-High (3.3V con lluvia).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Temp. y humedad del aire (BME280 además presión).\\nSOIL_ANALOG/CAPACITIVE: Humedad del suelo.\\nDS18B20: Temp. del suelo.\\nRAIN_ANALOG/DIGITAL: Lluvia directa.",
    tipDataPin: "El pin GPIO del ESP32 al que está conectada la línea de datos del sensor.",
    tipI2cAddress: "Dirección I²C del sensor (ej. 0x76 o 0x44). Si está vacía (-1), se utiliza la dirección predeterminada.",
    rainSensorThreshold: "Umbral del sensor de lluvia (%)",
    unknown: "Desconocido",
    inactive: "Inactivo",
    scanning: "Buscando redes...",
    noNetworks: "No se encontraron redes",
    scanFailed: "Error en la búsqueda",
    pinmapLoadError: "Error al cargar el mapa de pines",
    rr_POWERON_RESET: "Encendido / Arranque en frío",
    rr_SW_RESET: "Reinicio por software",
    rr_OWDT_RESET: "Reinicio por Watchdog",
    rr_DEEPSLEEP_RESET: "Reactivación de suspensión profunda",
    rr_SDIO_RESET: "Reinicio SDIO",
    rr_TG0WDT_SYS_RESET: "Reinicio de sistema Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Reinicio de sistema Timer Group 1",
    rr_RTCWDT_SYS_RESET: "Reinicio de sistema RTC Watchdog",
    rr_INTRUSION_RESET: "Reinicio por intrusión",
    rr_TGWDT_CPU_RESET: "Reinicio de CPU Timer Group Watchdog",
    rr_SW_CPU_RESET: "Reinicio de CPU por software",
    rr_RTCWDT_CPU_RESET: "Reinicio de CPU RTC",
    rr_RTCWDT_BROWN_OUT_RESET: "Caída de tensión RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "Reinicio RTC",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sección",
    diffParam: "Parámetro",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Caudalímetro",
    flowSensorLong: "Sensor de caudal y contador",
    flowRate: "Caudal",
    todayVolume: "Hoy",
    sessionVolume: "Riego actual",
    totalVolume: "Volumen total",
    pulsesPerLiter: "Pulsos / Litro (Factor K)",
    tipPulsesPerLiter: "Valor de calibración del sensor en pulsos por litro (ej. 450 para YF-S201).",
    minFlowThreshold: "Umbral de caudal mín. (L/min)",
    tipMinFlowThreshold: "Caudal mínimo para registrar paso de agua.",
    leakProtection: "Protección contra fugas y roturas",
    tipLeakProtection: "Activa parada de emergencia si se detecta flujo de agua sin válvulas abiertas (rotura de tubería o fuga).",
    leakNoDemandTimeout: "Tiempo límite de fuga sin válvula (seg)",
    tipLeakNoDemandTimeout: "Duración en segundos permitida de flujo sin válvulas abiertas antes del apagado de emergencia.",
    dryRunProtection: "Protección contra funcionamiento en seco",
    tipDryRunProtection: "Activa parada de emergencia si la bomba funciona sin flujo de agua (cisterna vacía o fallo de aspiración).",
    dryRunTimeout: "Tiempo límite de marcha en seco (seg)",
    tipDryRunTimeout: "Duración en segundos sin flujo con bomba activa antes del corte de emergencia.",
    resetFlow: "Restablecer contadores",
    resetFlowToday: "Restablecer hoy",
    resetFlowTotal: "Restablecer total",
    resetFlowTodayConfirm: "¿Desea restablecer a 0 el volumen de agua registrado hoy?",
    resetFlowTotalConfirm: "¿Desea restablecer a 0 el volumen de agua total acumulado?",
    leakAlertUnintended: "¡FUGA DETECTADA: Flujo sin válvulas abiertas!",
    leakAlertDryRun: "¡MARCHA EN SECO: Bomba activa sin flujo de agua!",
    enableFlowLogic: "Activar lógica de flujo",
    tipEnableFlowLogic: "Si está activado, se aplica la siguiente lógica del sensor de flujo.",
    synchronousWatering: "Riego síncrono (modo paralelo)",
    tipSynchronousWatering: "Si está activado, todas las zonas seleccionadas abren simultáneamente y apagan de forma individual según su tiempo. Si está desactivado, funcionan de manera secuencial.",
    shtHeater: "Calentador del sensor (descondensación)",
    tipShtHeater: "Activa el calentador interno del SHT3x/4x (SHT30/31/35, SHT40/41/45) para evaporar la humedad o la condensación en la membrana del sensor.",
    heatNow: "Calentar ahora",
    heating: "Calentando...",
    cooling: "Enfriando...",
    heaterDuration: "Duración calentamiento",
    tipHeaterDuration: "Duración del calentamiento en segundos (recomendado: 5-20s).",
    heaterAuto: "Descondensación automática",
    tipHeaterAuto: "Activa automáticamente el calentador según horario o cuando hay alta humedad.",
    heaterMode: "Modo de activación",
    tipHeaterMode: "Selecciona si el calentador se activa por horario, por umbral de humedad o ambos.",
    heaterModeSchedule: "Horario (hora fija)",
    heaterModeThreshold: "Umbral de humedad (> X%)",
    heaterModeBoth: "Ambos (horario y umbral)",
    heaterTime: "Hora de calentamiento",
    tipHeaterTime: "Hora (HH:MM) en que se inicia el calentamiento nocturno para eliminar la condensación.",
    heaterThreshold: "Umbral de humedad (%)",
    tipHeaterThreshold: "Activar calentamiento cuando la humedad relativa alcance o supere este valor.",
    heaterCooldown: "Tiempo de espera / Cooldown (min)",
    tipHeaterCooldown: "Pausa mínima entre dos ciclos automáticos para evitar ciclos continuos.",
    heaterStarted: "Calentador del sensor activado",
    heaterFailed: "No se pudo activar el calentador",
    heaterSensorOffline: "Sensor no encontrado o desconectado",
    heaterCompleted: "Calentamiento finalizado, enfriando sensor",
  },
  // MARK: italian
  it: {
    dashboard: "Cruscotto",
    timer: "Timer",
    schedule: "Programmazione",
    settings: "Impostazioni",
    system: "Sistema",
    emergency: "ARRESTO EMERGENZA",
    emergencyRelease: "Sblocca emergenza",
    temperature: "Temperatura",
    humidity: "Umidità",
    soilMoisture: "Umidità del suolo",
    rainPast: "Precipitazioni",
    rainForecast: "Previsioni",
    channels: "Canali",
    sensors: "Sensori",
    network: "Rete",
    weather: "Meteo",
    logic: "Logica",
    automation: "Automazione",
    mqtt: "MQTT",
    on: "ACCESO",
    off: "SPENTO",
    save: "Salva",
    cancel: "Annulla",
    close: "Chiudi",
    pinmap: "Mappatura pin",
    pinMapTitle: "Mappa pin GPIO ESP32-WROOM",
    pinMapType: "Tipo",
    pinMapStatus: "Stato / Assegnazione",
    pinMapUnused: "Nessun pin assegnato",
    start: "Avvia",
    stop: "Arresta",
    duration: "Durata",
    min: "min",
    enabled: "Abilitato",
    disabled: "Disabilitato",
    name: "Nome",
    type: "Tipo",
    valve: "Valvola",
    pump: "Pompa",
    action: "Azione",
    relayPin: "Pin relè",
    buttonPin: "Pin pulsante",
    ledPin: "Pin LED",
    maxRunTime: "Tempo max funzionamento (minuti)",
    pumpAssignment: "Assegnazione pompa",
    none: "Nessuno",
    addChannel: "Aggiungi canale",
    removeChannel: "Rimuovi canale",
    saved: "Salvato!",
    channelLabel: "Canale",
    sensorLabel: "Sensore",
    maxNineChannels: "Massimo 9 canali possibili",
    maxSixSensors: "Massimo 6 sensori possibili",
    minOneChannel: "Almeno un canale richiesto",
    tipSensorEnabled: "Abilita o disabilita questo sensore",
    reloadTitleUpdate: "Ricarica per aggiornare i titoli",
    espTime: "Ora ESP",
    error: "Errore",
    timerSettings: "Impostazioni timer",
    scheduleTime: "Ora di avvio",
    selectChannels: "Seleziona canali",
    startNow: "Avvia ora",
    stopAll: "Arresta tutti",
    monday: "Lunedì",
    tuesday: "Martedì",
    wednesday: "Mercoledì",
    thursday: "Giovedì",
    friday: "Venerdì",
    saturday: "Sabato",
    sunday: "Domenica",
    mon: "Lunedì",
    tue: "Martedì",
    wed: "Mercoledì",
    thu: "Giovedì",
    fri: "Venerdì",
    sat: "Sabato",
    sun: "Domenica",
    active: "Attivo",
    time: "Ora",
    edit: "Modifica",
    moveUp: "Sposta su",
    moveDown: "Sposta giù",
    deleteEntry: "Elimina",
    hostname: "Nome host",
    ntpServer: "Server NTP",
    timezone: "Fuso orario",
    offlineMode: "Modalità offline",
    tipOfflineMode: "Disabilita i tentativi di connessione Wi-Fi all'avvio e mantiene attivo l'Access Point in modo permanente per il controllo locale.",
    syncTime: "Sincronizza ora di sistema",
    syncTimeBtn: "Sincronizza ora",
    syncTimeTip: "Allinea l'orologio dell'ESP32 con l'ora del browser o del server NTP.",
    timeSyncedNtp: "Ora sincronizzata con successo con il server NTP!",
    timeSyncedManual: "Ora sincronizzata con successo con il browser!",
    ssid: "SSID",
    password: "Password",
    connect: "Connetti",
    scanNetworks: "Cerca reti",
    weatherService: "Servizio meteo",
    lastWeatherUpdate: "Ultimo aggiornamento",
    windSpeed: "Velocità del vento",
    soilMoistureSim: "Umidità suolo (sim.)",
    soilTempSim: "Temp. suolo (sim.)",
    apiKey: "Chiave API",
    latitude: "Latitudine",
    longitude: "Longitudine",
    apPassword: "Password Access Point",
    durationPast: "Pioggia passata (ore)",
    durationForecast: "Previsione pioggia (ore)",
    autoMode: "Modalità automatica",
    considerRain: "Considera pioggia",
    considerForecast: "Considera previsioni",
    precipitationThreshold: "Soglia precipitazioni (mm)",
    forecastThreshold: "Soglia previsioni (mm)",
    considerSunset: "Considera tramonto",
    mqttEnabled: "MQTT abilitato",
    mqttServer: "Broker",
    mqttPort: "Porta",
    mqttUser: "Nome utente",
    mqttPassword: "Password",
    mqttTopic: "Prefisso topic",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Connesso",
    mqttDisconnected: "Disconnesso",
    notConnected: "Non connesso",
    restart: "Riavvia",
    reset: "Ripristino di fabbrica",
    downloadConfig: "Scarica configurazione",
    uploadConfig: "Carica configurazione",
    resetConfirm: "Vuoi davvero ripristinare tutte le impostazioni?",
    restartConfirm: "Riavviare l'ESP32?",
    confirm: "Conferma",
    version: "Versione",
    ip: "Indirizzo IP",
    gateway: "Gateway",
    subnet: "Subnet mask",
    macAddr: "Indirizzo MAC",
    chipModel: "Modello di chip",
    uptime: "Tempo di attività",
    freeHeap: "Memoria heap libera",
    minFreeHeap: "RAM libera min.",
    flashSize: "Dimensione Flash",
    cpuTemp: "Temperatura CPU",
    maxAllocHeap: "Blocco libero più grande",
    flashSpeed: "Velocità Flash",
    flashMode: "Modalità Flash",
    resetReasonLabel: "Causa ultimo riavvio",
    rr_poweron: "Accensione iniziale (Power-On)",
    rr_ext: "Pin di reset esterno",
    rr_sw: "Riavvio software",
    rr_panic: "Eccezione / Kernel panic",
    rr_wdt: "Reset Watchdog",
    rr_deepsleep: "Risveglio da sospensione profonda",
    rr_brownout: "Caduta di tensione (Brownout)",
    rr_unknown: "Sconosciuto",
    cpuFreq: "Frequenza CPU",
    filesystem: "File system",
    sensorType: "Tipo di sensore",
    dataPin: "Pin dati",
    powerPin: "Pin alimentazione",
    i2cAddress: "Indirizzo I2C",
    addSensor: "Aggiungi sensore",
    removeSensor: "Rimuovi sensore",
    available: "Disponibile",
    unavailable: "Non disponibile",
    rebootRecommended: "Riavvio consigliato",
    emergencyActive: "ARRESTO EMERGENZA ATTIVO",
    wateringActive: "Irrigazione attiva",
    noSensors: "Nessun sensore configurato",
    refreshWeather: "Aggiorna meteo",
    webserial: "WebSerial",
    pinWarning: "Avviso pin",
    pinInUse: "Pin già in uso",
    wifiConnected: "Connesso",
    signal: "Segnale",
    wifi: "Wi-Fi",
    log: "Cronologia",
    noLogEntries: "Nessun evento di irrigazione registrato.",
    logChannel: "Canale",
    logStart: "Inizio",
    logEnd: "Fine",
    logDuration: "Durata",
    logOrigin: "Origine",
    logDate: "Data",
    timerDuration: "Durata timer (minuti)",
    timerScheduled: "Avvio programmato",
    soilMoistureMode: "Considera umidità suolo",
    soilMoistureThreshold: "Soglia umidità del suolo (%)",
    frostProtection: "Protezione antigelo",
    frostTemperature: "Temperatura di gelo (°C)",
    frostValveProtection: "Protezione antigelo valvole (apri valvole senza pompa)",
    rainSensor: "Sensore pioggia",
    rainSensorPin: "Pin GPIO sensore pioggia",
    rainSensorActiveHigh: "Sensore pioggia Active-High",
    useRainSensor: "Usa sensore pioggia",
    nextSchedule: "Prossima programmazione",
    noSchedule: "Nessuna programmazione attiva",
    recentActivity: "Attività recenti",
    noWeatherData: "Nessun dato",
    customTz: "Fuso orario personalizzato (POSIX)",
    selectSensor: "Seleziona sensore",
    noSensorAvailable: "Nessun sensore disponibile",
    soilSensorSelect: "Sensore di suolo",
    tipSensor: "Seleziona il sensore per misurare questo canale",
    tipAction: "Azione",
    tipChannelType: "Tipo di canale (pompa o valvola)",
    rainMin: "Pioggia min.",
    rainMax: "Pioggia max.",
    tipRainMin: "Quantità minima di pioggia per ritardo",
    tipRainMax: "Quantità di pioggia per saltare completamente l'irrigazione",
    resetAllSchedules: "Ripristina tutte le programmazioni",
    resetSchedulesConfirmTitle: "Ripristina programmazioni",
    resetSchedulesConfirmText: "Sei sicuro di voler eliminare tutte le programmazioni? Verranno ripristinati tutti gli orari e i giorni.",
    tipStopValves: "Se abilitato: lo spegnimento manuale di una pompa chiude automaticamente tutte le valvole associate.",
    tipAutoMode: "Se abilitato, le programmazioni verranno saltate in determinate condizioni (pioggia, gelo, umidità del suolo).",
    tipRain: "Salta l'irrigazione se le precipitazioni misurate superano la soglia.",
    tipForecast: "Salta l'irrigazione se le precipitazioni previste superano la soglia.",
    tipSunset: "Avvia l'irrigazione solo dopo il tramonto per ridurre l'evaporazione.",
    tipSoilMoisture: "Salta l'irrigazione se l'umidità del suolo supera la soglia. Richiede un sensore calibrato.",
    tipFrost: "Impedisce l'irrigazione a temperature inferiori alla soglia per evitare danni da gelo.",
    tipFrostValve: "Apre le valvole senza avviare la pompa in caso di gelo per evitare il congelamento delle tubazioni.",
    tipRainSensor: "Salta automaticamente l'irrigazione in caso di pioggia rilevata. Supporta sensori digitali e analogici.",
    tipPump: "Assegna a questa valvola una pompa che verrà attivata automaticamente insieme.",
    tipMaxRunTime: "Tempo massimo di funzionamento in minuti. Protezione contro il funzionamento continuo accidentale.",
    tipEnabled: "Se disabilitato, questo canale viene saltato nelle programmazioni e nel timer. Il controllo manuale rimane possibile.",
    tipTimerDuration: "Durata in minuti per cui ciascun circuito selezionato verrà irrigato in sequenza.",
    tipTimerScheduled: "Se abilitato, il timer si avvia automaticamente all'orario impostato.",
    tipHostname: "Nome dell'ESP32 nella rete (mDNS). Raggiungibile su http://hostname.local",
    tipNtp: "Server orario per la sincronizzazione automatica dell'ora.",
    tipTimezone: "Fuso orario in formato POSIX per il corretto calcolo dell'ora locale.",
    tipWeatherService: "Selezione del provider di dati meteo.",
    tipMqtt: "Broker MQTT per l'integrazione in sistemi domotici come Home Assistant.",
    tipMqttHA: "Rilevamento automatico da parte di Home Assistant tramite MQTT Discovery.",
    tipRelayPin: "Pin GPIO per il modulo relè. Deve essere un pin di uscita. Lascia vuoto o -1 per disabilitare.",
    tipButtonPin: "Pin GPIO per pulsante fisico. I pin solo ingresso (34-39) richiedono resistenza esterna.",
    tipLedPin: "Pin GPIO per LED di stato. Lampeggia durante irrigazione automatica, fisso in manuale.",
    pumpAssigned: "tramite",
    stopValvesOnPumpStop: "Chiudi valvole all'arresto pompa",
    stopValvesTip: "Se attivo, tutte le valvole verranno chiuse quando la pompa associata viene arrestata manualmente.",
    startPumpOnValveStart: "Accendi pompa con valvole",
    startPumpTip: "Se attivo, la pompa assegnata verrà accesa automaticamente all'apertura di una valvola.",
    timing: "Tempi e ritardi",
    pumpsAutoSwitched: "Le pompe vengono attivate automaticamente",
    emergencyActivated: "ARRESTO EMERGENZA Attivato",
    emergencyReleased: "ARRESTO EMERGENZA Sbloccato",
    actions: "Azioni",
    originManual: "Manuale",
    originTimer: "Timer",
    originTimetable: "Orario",
    originWeb: "Web UI",
    originButton: "Pulsante fisico",
    originMqtt: "MQTT",
    scheduleAction: "Pianifica",
    pleaseSelectChannel: "Seleziona almeno un canale.",
    pleaseSelectTime: "Seleziona un orario.",
    appTitle: "Sistema di irrigazione da giardino",
    emergencyBannerText: "ARRESTO EMERGENZA ATTIVO! Tutte le valvole e pompe sono spente.",
    total: "Totale",
    step: "Passo",
    end: "Fine",
    activeSince: "Attivo da",
    today: "Oggi",
    tomorrow: "Domani",
    day: "Giorno",
    toggleAll: "Seleziona tutti",
    noCircuits: "Nessun circuito",
    logSubtitle: "Eventi di irrigazione ({count} eventi)",
    clearLog: "Cancella cronologia",
    clearLogConfirmTitle: "Cancella cronologia",
    clearLogConfirmText: "Sei sicuro di voler cancellare l'intera cronologia di irrigazione? L'operazione non può essere annullata.",
    tipSchedule: "La programmazione si avvia automaticamente nei giorni abilitati all'ora impostata.",
    emergencyAct: "Emergenza (Attiva)",
    emergencyRel: "Emergenza (Disattivata)",
    scheduled: "Programmato",
    timerScheduledText: "Timer programmato",
    addSchedule: "Aggiungi nuova programmazione",
    deleteSchedule: "Elimina programmazione",
    scheduleTitle: "Programmazione",
    days: "Giorni",
    everyDay: "ogni giorno",
    daily: "Giornaliero",
    weekdays: "Lun-Ven",
    weekend: "Sab-Dom",
    noDays: "Nessun giorno",
    channelDelay: "Pausa tra zone (sec)",
    tipChannelDelay: "Tempo in secondi di attesa del sistema tra due zone.",
    seasonalAdjust: "Regolazione stagionale (%)",
    tipSeasonalAdjust: "Moltiplicatore percentuale per la durata di tutte le zone (predefinito 100%).",
    pumpLeadTime: "Anticipo pompa (sec)",
    tipPumpLeadTime: "La pompa si avvia X secondi prima dell'apertura della valvola per accumulare pressione.",
    pumpLagTime: "Ritardo spegnimento pompa (sec)",
    tipPumpLagTime: "La pompa continua a funzionare per X secondi dopo la chiusura della valvola.",
    waterRestrictionsTitle: "Restrizioni orarie",
    waterRestrictionEnable: "Abilita restrizioni per scarsità d'acqua",
    waterRestrictionBehavior: "Comportamento durante irrigazione attiva",
    tipWaterRestriction: "Blocca l'irrigazione automatica nelle ore più calde del giorno per evitare evaporazione e bruciature.",
    waterRestrictionAbort: "Interrompi cicli attivi immediatamente",
    waterRestrictionFinish: "Consenti il completamento dei cicli attivi",
    waterRestrictionStartHour: "Inizio restrizione",
    waterRestrictionEndHour: "Fine restrizione",
    waterRestrictionTempThreshold: "Soglia di temperatura (°C)",
    waterRestrictionTempSource: "Fonte temperatura",
    waterRestrictionWarnManual: "Avviso durante irrigazione manuale",
    tipWaterRestrictionWarnManual: "Mostra un avviso di conferma quando si tenta di irrigare manualmente durante le ore di restrizione attive.",
    waterRestrictionWarnTitle: "Restrizione idrica attiva!",
    waterRestrictionWarnManualMsg: "Attualmente è attiva una restrizione idrica (limiti di temperatura o orario superati). Vuoi comunque avviare l'irrigazione manualmente?",
    startAnyway: "Avvia comunque",
    tempSourceAuto: "Automatico (Sensore con fallback meteo)",
    tempSourceWeather: "Servizio meteo",
    tempSourceSensor: "Sensore locale",
    serialTimestamps: "Timestamp",
    serialAutoscroll: "Scorrimento automatico",
    serialExport: "Esporta output",
    serialClear: "Cancella output",
    serialBack: "Indietro",
    serialConnecting: "Connessione alla console...",
    serialConnected: "Console seriale connessa",
    serialDisconnected: "Console disconnessa",
    serialOpenNewTab: "Apri in nuova scheda",
    weatherEnabled: "Meteo abilitato",
    tipWeatherEnabled: "Recupera dati meteo, li mostra sul cruscotto e li usa per la logica di irrigazione.",
    weatherShowForecast: "Mostra previsioni meteo",
    tipWeatherShowForecast: "Mostra una scheda con temperatura, probabilità di pioggia e icona meteo sul cruscotto.",
    weatherForecast: "Meteo attuale e previsioni",
    rainRisk: "Probabilità di pioggia",
    weatherModel: "Modello meteo",
    tipWeatherModel: "Modello di previsione specifico per Open-Meteo. 'Auto' seleziona automaticamente il modello migliore.",
    precipitationProbabilityForecast: "Soglia probabilità di pioggia (%)",
    tipPrecipitationProbabilityForecast: "Salta l'irrigazione solo se la probabilità di pioggia prevista supera questa soglia.",
    considerForecastProbability: "Considera probabilità di pioggia",
    tipForecastProbability: "Salta l'irrigazione solo se anche la probabilità di pioggia prevista supera la soglia.",
    sunsetTime: "Tramonto",
    source: "Origine",
    sensor: "Sensore",
    selectFile: "Seleziona file...",
    w_clear: "Cielo sereno",
    w_partly_cloudy: "Parzialmente nuvoloso",
    w_cloudy: "Nuvoloso",
    w_fog: "Nebbia",
    w_drizzle: "Pioviggine",
    w_rain: "Pioggia",
    w_snow: "Neve",
    w_rain_showers: "Rovesci",
    w_thunderstorm: "Temporale",
    builtBy: "Sviluppato da",
    creditsLicense: "Licenza GPLv3 · Open Source",
    creditsViewSource: "Visualizza sorgente su GitHub",
    soilMin: "Valore asciutto (Min)",
    soilMax: "Valore bagnato (Max)",
    tipSoilMin: "Il valore analogico misurato in terreno asciutto (o in aria). Valori più alti indicano maggiore siccità.",
    tipSoilMax: "Il valore analogico misurato in terreno molto umido (o in acqua). Valori più bassi indicano maggiore umidità.",
    tipPowerPin: "Pin GPIO opzionale per alimentare il sensore. Lasciare (-1) se alimentato continuamente. Si attiva solo durante la misurazione per prevenire corrosione.",
    offset: "Offset",
    tempOffset: "Offset temperatura (°C)",
    humOffset: "Offset umidità (%)",
    pressOffset: "Offset pressione (hPa)",
    soilOffset: "Offset umidità suolo (%)",
    rainOffset: "Offset pioggia (%)",
    tipOffset: "Valore di correzione sommato o sottratto alle letture (es. 1.5 o -2.0).",
    calibrate: "Calibra",
    calibTitle: "Calibrazione sensore di umidità",
    calibRawValue: "Valore ADC attuale",
    calibMinWet: "Umido (100% acqua)",
    calibMaxDry: "Asciutto (0% aria)",
    calibMoisturePreview: "Umidità calcolata",
    calibReset: "Ripristina valori",
    calibApplyWet: "Imposta valore umido",
    calibApplyDry: "Imposta valore asciutto",
    calibApplyBoth: "Salva calibrazione",
    calibInstructions: "Guida alla calibrazione:",
    calibStep1: "Tieni il sensore all'asciutto in aria -> attendi la stabilizzazione -> 'Imposta valore attuale come asciutto'.",
    calibStep2: "Immergi il sensore in un bicchiere d'acqua -> 'Imposta valore attuale come bagnato'.",
    calibStep3: "Fai clic su 'Salva calibrazione' per memorizzarla direttamente nell'ESP32.",
    calibAppliedSuccess: "Valori di calibrazione salvati con successo!",
    calibInvalidPin: "Seleziona prima un pin dati GPIO valido per il sensore.",
    powerConstant: "Alimentazione continua (nessun pin di alimentazione)",
    powerNotUsed: "Alimentazione: non collegata",
    setupNewWifi: "Configura nuova rete Wi-Fi...",
    autoRebootEnabled: "Abilita riavvio giornaliero",
    autoRebootHour: "Ora di riavvio",
    tipAutoReboot: "Riavvia l'ESP32 ogni giorno all'ora impostata (a condizione che non ci sia irrigazione attiva) per evitare frammentazione.",
    buttonLock: "Blocco pulsanti fisici",
    tipButtonLock: "Blocca completamente il comando manuale tramite pulsanti fisici. In arresto emergenza, una pressione di 3s sblocca l'emergenza.",
    statusLedEnabled: "Abilita LED di stato",
    tipStatusLedEnabled: "Abilita il LED di stato globale per mostrare lo stato del sistema (OTA, Wi-Fi, emergenza, irrigazione, heartbeat).",
    statusLedPin: "Pin LED di stato (GPIO)",
    maxLogEntries: "Voci massime di registro",
    tipMaxLogEntries: "Numero massimo di voci di registro da visualizzare/memorizzare (1-60).",
    appName: "Nome applicazione",
    backupWarningTitle: "Ripristino impostazioni di fabbrica",
    backupWarningText: "Attenzione: tutte le impostazioni verranno cancellate definitivamente. Scaricare un backup prima di procedere?",
    downloadBackup: "Scarica backup",
    proceedReset: "Ripristina",
    activeLevel: "Livello attivo",
    tipActiveLevel: "Determina il livello logico per la pioggia: Active-Low (0V con pioggia) o Active-High (3.3V con pioggia).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Temperatura e umidità aria (BME280 anche pressione).\\nSOIL_ANALOG/CAPACITIVE: Umidità suolo.\\nDS18B20: Temperatura suolo.\\nRAIN_ANALOG/DIGITAL: Pioggia diretta.",
    tipDataPin: "Il pin GPIO dell'ESP32 a cui è collegata la linea dati del sensore.",
    tipI2cAddress: "L'indirizzo I²C del sensore (es. 0x76 o 0x44). Se vuoto (-1), viene utilizzato il valore predefinito.",
    rainSensorThreshold: "Soglia sensore pioggia (%)",
    unknown: "Sconosciuto",
    inactive: "Inattivo",
    scanning: "Ricerca reti in corso...",
    noNetworks: "Nessuna rete trovata",
    scanFailed: "Ricerca fallita",
    pinmapLoadError: "Errore nel caricamento della mappa dei pin",
    rr_POWERON_RESET: "Power-On / Avvio a freddo",
    rr_SW_RESET: "Riavvio software",
    rr_OWDT_RESET: "Reset Watchdog",
    rr_DEEPSLEEP_RESET: "Risveglio da sospensione profonda",
    rr_SDIO_RESET: "Reset SDIO",
    rr_TG0WDT_SYS_RESET: "Reset di sistema Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Reset di sistema Timer Group 1",
    rr_RTCWDT_SYS_RESET: "Reset di sistema RTC Watchdog",
    rr_INTRUSION_RESET: "Reset per intrusione",
    rr_TGWDT_CPU_RESET: "Reset CPU Timer Group Watchdog",
    rr_SW_CPU_RESET: "Reset CPU software",
    rr_RTCWDT_CPU_RESET: "Reset CPU RTC",
    rr_RTCWDT_BROWN_OUT_RESET: "Caduta di tensione RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "Reset RTC",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sezione",
    diffParam: "Parametro",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Flussometro",
    flowSensorLong: "Sensore di flusso e contatore",
    flowRate: "Portata",
    todayVolume: "Oggi",
    sessionVolume: "Irrigazione corrente",
    totalVolume: "Volume totale",
    pulsesPerLiter: "Impulsi / Litro (Fattore K)",
    tipPulsesPerLiter: "Valore di calibrazione del flussometro in impulsi per litro (es. 450 per YF-S201).",
    minFlowThreshold: "Soglia di flusso minima (L/min)",
    tipMinFlowThreshold: "Portata minima affinché venga registrato il passaggio dell'acqua.",
    leakProtection: "Protezione perdite e rottura tubi",
    tipLeakProtection: "Attiva l'arresto di emergenza se viene rilevato flusso senza valvole attive (rottura tubo o perdita).",
    leakNoDemandTimeout: "Timeout perdita senza valvole (sec)",
    tipLeakNoDemandTimeout: "Durata in secondi in cui il flusso senza valvole aperte è tollerato prima dell'arresto di emergenza.",
    dryRunProtection: "Protezione contro marcia a secco",
    tipDryRunProtection: "Attiva l'arresto d'emergenza se una pompa gira senza flusso d'acqua rilevato (cisterna vuota).",
    dryRunTimeout: "Timeout marcia a secco pompa (sec)",
    tipDryRunTimeout: "Durata in secondi senza flusso con pompa attiva prima dello spegnimento di sicurezza.",
    resetFlow: "Azzera contatori",
    resetFlowToday: "Azzera oggi",
    resetFlowTotal: "Azzera totale",
    resetFlowTodayConfirm: "Vuoi azzerare a 0 il volume d'acqua registrato oggi?",
    resetFlowTotalConfirm: "Vuoi azzerare a 0 il volume cumulativo totale?",
    leakAlertUnintended: "PERDITA RILEVATA: Flusso senza valvole aperte!",
    leakAlertDryRun: "MARCIA A SECCO: Pompa attiva senza flusso d'acqua!",
    enableFlowLogic: "Abilita logica di flusso",
    tipEnableFlowLogic: "Se abilitato, viene applicata la seguente logica del sensore di flusso.",
    synchronousWatering: "Irrigazione sincrona (modalità parallela)",
    tipSynchronousWatering: "Se abilitato, tutte le zone selezionate si aprono contemporaneamente e si spengono singolarmente in base alla durata. Se disabilitato, funzionano in sequenza.",
    shtHeater: "Riscaldatore sensore (decondensazione)",
    tipShtHeater: "Attiva il riscaldatore interno di SHT3x/4x (SHT30/31/35, SHT40/41/45) per far evaporare l'umidità o la condensa sulla membrana del sensore.",
    heatNow: "Riscalda ora",
    heating: "Riscaldamento...",
    cooling: "Raffreddamento...",
    heaterDuration: "Durata riscaldamento",
    tipHeaterDuration: "Durata del riscaldamento in secondi (consigliato: 5-20s).",
    heaterAuto: "Decondensazione automatica",
    tipHeaterAuto: "Attiva automaticamente il riscaldamento secondo orario o in caso di elevata umidità.",
    heaterMode: "Modalità di attivazione",
    tipHeaterMode: "Scegli se attivare il riscaldamento programmato, su soglia di umidità o entrambi.",
    heaterModeSchedule: "Orario (ora fissa)",
    heaterModeThreshold: "Soglia di umidità (> X%)",
    heaterModeBoth: "Entrambi (orario e soglia)",
    heaterTime: "Ora di riscaldamento",
    tipHeaterTime: "Orario (HH:MM) in cui si avvia il riscaldamento notturno per rimuovere la condensa.",
    heaterThreshold: "Soglia umidità (%)",
    tipHeaterThreshold: "Attiva il riscaldamento quando l'umidità relativa raggiunge o supera questo valore.",
    heaterCooldown: "Tempo di attesa / Cooldown (min)",
    tipHeaterCooldown: "Pausa minima tra due cicli automatici per evitare cicli continui.",
    heaterStarted: "Riscaldatore sensore attivato",
    heaterFailed: "Impossibile attivare il riscaldatore",
    heaterSensorOffline: "Sensore non trovato o offline",
    heaterCompleted: "Riscaldamento completato, raffreddamento sensore",
  },
  // MARK: dutch
  nl: {
    dashboard: "Dashboard",
    timer: "Timer",
    schedule: "Planning",
    settings: "Instellingen",
    system: "Systeem",
    emergency: "NOODSTOP",
    emergencyRelease: "Noodstop ontgrendelen",
    temperature: "Temperatuur",
    humidity: "Luchtvochtigheid",
    soilMoisture: "Bodemvochtigheid",
    rainPast: "Neerslag",
    rainForecast: "Weersverwachting",
    channels: "Kanalen",
    sensors: "Sensoren",
    network: "Netwerk",
    weather: "Weer",
    logic: "Logica",
    automation: "Automatisering",
    mqtt: "MQTT",
    on: "AAN",
    off: "UIT",
    save: "Opslaan",
    cancel: "Annuleren",
    close: "Sluiten",
    pinmap: "Pinbezetting",
    pinMapTitle: "GPIO Pinoverzicht ESP32-WROOM",
    pinMapType: "Type",
    pinMapStatus: "Status / Toewijzing",
    pinMapUnused: "Geen pinnen toegewezen",
    start: "Start",
    stop: "Stop",
    duration: "Duur",
    min: "min",
    enabled: "Ingeschakeld",
    disabled: "Uitgeschakeld",
    name: "Naam",
    type: "Type",
    valve: "Klep",
    pump: "Pomp",
    action: "Actie",
    relayPin: "Relais-pin",
    buttonPin: "Knop-pin",
    ledPin: "LED-pin",
    maxRunTime: "Max. looptijd (minuten)",
    pumpAssignment: "Pomp-toewijzing",
    none: "Geen",
    addChannel: "Kanaal toevoegen",
    removeChannel: "Kanaal verwijderen",
    saved: "Opgeslagen!",
    channelLabel: "Kanaal",
    sensorLabel: "Sensor",
    maxNineChannels: "Maximaal 9 kanalen mogelijk",
    maxSixSensors: "Maximaal 6 sensoren mogelijk",
    minOneChannel: "Minimaal één kanaal vereist",
    tipSensorEnabled: "Schakel deze sensor in of uit",
    reloadTitleUpdate: "Herladen om titels bij te werken",
    espTime: "ESP-tijd",
    error: "Fout",
    timerSettings: "Timer-instellingen",
    scheduleTime: "Starttijd",
    selectChannels: "Kanalen selecteren",
    startNow: "Nu starten",
    stopAll: "Alles stoppen",
    monday: "Maandag",
    tuesday: "Dinsdag",
    wednesday: "Woensdag",
    thursday: "Donderdag",
    friday: "Vrijdag",
    saturday: "Zaterdag",
    sunday: "Zondag",
    mon: "Maandag",
    tue: "Dinsdag",
    wed: "Woensdag",
    thu: "Donderdag",
    fri: "Vrijdag",
    sat: "Zaterdag",
    sun: "Zondag",
    active: "Actief",
    time: "Tijd",
    edit: "Bewerken",
    moveUp: "Omhoog",
    moveDown: "Omlaag",
    deleteEntry: "Verwijderen",
    hostname: "Hostnaam",
    ntpServer: "NTP-server",
    timezone: "Tijdzone",
    offlineMode: "Offline-modus",
    tipOfflineMode: "Voorkomt Wi-Fi-verbindingspogingen bij het opstarten en start het Access Point permanent voor lokale bediening.",
    syncTime: "Systeemtijd synchroniseren",
    syncTimeBtn: "Nu synchroniseren",
    syncTimeTip: "Synchroniseert de klok van de ESP32 met de tijd van uw browser of NTP-server.",
    timeSyncedNtp: "Tijd succesvol gesynchroniseerd met NTP-server!",
    timeSyncedManual: "Tijd succesvol gesynchroniseerd met browser!",
    ssid: "SSID",
    password: "Wachtwoord",
    connect: "Verbinden",
    scanNetworks: "Netwerken zoeken",
    weatherService: "Weerdienst",
    lastWeatherUpdate: "Laatste update",
    windSpeed: "Windsnelheid",
    soilMoistureSim: "Bodemvochtigheid (gesim.)",
    soilTempSim: "Bodemtemp. (gesim.)",
    apiKey: "API-sleutel",
    latitude: "Breedtegraad",
    longitude: "Lengtegraad",
    apPassword: "Access Point wachtwoord",
    durationPast: "Neerslag verleden (uren)",
    durationForecast: "Neerslag voorspelling (uren)",
    autoMode: "Automatische modus",
    considerRain: "Houd rekening met regen",
    considerForecast: "Rekening houden met voorspelling",
    precipitationThreshold: "Neerslagdrempel (mm)",
    forecastThreshold: "Voorspellingsdrempel (mm)",
    considerSunset: "Rekening houden met zonsondergang",
    mqttEnabled: "MQTT ingeschakeld",
    mqttServer: "Broker",
    mqttPort: "Poort",
    mqttUser: "Gebruikersnaam",
    mqttPassword: "Wachtwoord",
    mqttTopic: "Topic-voorvoegsel",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Verbonden",
    mqttDisconnected: "Niet verbonden",
    notConnected: "Niet verbonden",
    restart: "Herstarten",
    reset: "Fabrieksreset",
    downloadConfig: "Configuratie downloaden",
    uploadConfig: "Configuratie uploaden",
    resetConfirm: "Weet u zeker dat u alle instellingen wilt resetten?",
    restartConfirm: "ESP32 herstarten?",
    confirm: "Bevestigen",
    version: "Versie",
    ip: "IP-adres",
    gateway: "Gateway",
    subnet: "Subnetmasker",
    macAddr: "MAC-adres",
    chipModel: "Chipmodel",
    uptime: "Uptime",
    freeHeap: "Vrij geheugen (Heap)",
    minFreeHeap: "Min. vrij RAM",
    flashSize: "Flash-grootte",
    cpuTemp: "CPU-temperatuur",
    maxAllocHeap: "Grootste vrije blok",
    flashSpeed: "Flash-snelheid",
    flashMode: "Flash-modus",
    resetReasonLabel: "Reden laatste herstart",
    rr_poweron: "Inschakeling (Power-on)",
    rr_ext: "Externe resetpin",
    rr_sw: "Software-herstart",
    rr_panic: "Softwarefout / Kernel-paniek",
    rr_wdt: "Watchdog-reset",
    rr_deepsleep: "Ontwaken uit diepe slaap",
    rr_brownout: "Spanningsdip (Brownout)",
    rr_unknown: "Onbekend",
    cpuFreq: "CPU-frequentie",
    filesystem: "Bestandssysteem",
    sensorType: "Sensortype",
    dataPin: "Datapin",
    powerPin: "Voedingspin",
    i2cAddress: "I2C-adres",
    addSensor: "Sensor toevoegen",
    removeSensor: "Sensor verwijderen",
    available: "Beschikbaar",
    unavailable: "Niet beschikbaar",
    rebootRecommended: "Herstart aanbevolen",
    emergencyActive: "NOODSTOP ACTIEF",
    wateringActive: "Bewatering actief",
    noSensors: "Geen sensoren geconfigureerd",
    refreshWeather: "Weer vernieuwen",
    webserial: "WebSerial",
    pinWarning: "Pin-waarschuwing",
    pinInUse: "Pin al in gebruik",
    wifiConnected: "Verbonden",
    signal: "Signaal",
    wifi: "Wi-Fi",
    log: "Geschiedenis",
    noLogEntries: "Nog geen bewateringsgebeurtenissen geregistreerd.",
    logChannel: "Kanaal",
    logStart: "Start",
    logEnd: "Einde",
    logDuration: "Duur",
    logOrigin: "Bron",
    logDate: "Datum",
    timerDuration: "Timerduur (minuten)",
    timerScheduled: "Geplande start",
    soilMoistureMode: "Rekening houden met bodemvocht",
    soilMoistureThreshold: "Drempel bodemvochtigheid (%)",
    frostProtection: "Vorstbeveiliging",
    frostTemperature: "Vorsttemperatuur (°C)",
    frostValveProtection: "Klep-vorstbeveiliging (kleppen openen zonder pomp)",
    rainSensor: "Regensensor",
    rainSensorPin: "Regensensor GPIO-pin",
    rainSensorActiveHigh: "Regensensor Active-High",
    useRainSensor: "Regensensor gebruiken",
    nextSchedule: "Volgende planning",
    noSchedule: "Geen planning actief",
    recentActivity: "Recente activiteit",
    noWeatherData: "Geen gegevens",
    customTz: "Aangepaste tijdzone (POSIX)",
    selectSensor: "Sensor selecteren",
    noSensorAvailable: "Geen sensor beschikbaar",
    soilSensorSelect: "Bodemsensor",
    tipSensor: "Selecteer sensor om dit kanaal te meten",
    tipAction: "Actie",
    tipChannelType: "Kanaaltype (pomp of klep)",
    rainMin: "Regen min.",
    rainMax: "Regen max.",
    tipRainMin: "Minimale hoeveelheid regen voor uitstel",
    tipRainMax: "Hoeveelheid regen om bewatering volledig over te slaan",
    resetAllSchedules: "Alle planningen resetten",
    resetSchedulesConfirmTitle: "Planningen resetten",
    resetSchedulesConfirmText: "Weet u zeker dat u alle planningen wilt verwijderen? Dit reset alle tijden en dagen.",
    tipStopValves: "Indien ingeschakeld: bij het handmatig uitschakelen van een pomp worden ook alle bijbehorende kleppen automatisch gesloten.",
    tipAutoMode: "Indien ingeschakeld, worden planningen overgeslagen onder bepaalde omstandigheden (regen, vorst, bodemvochtigheid).",
    tipRain: "Slaat bewatering over als de gemeten neerslag boven de drempel ligt.",
    tipForecast: "Slaat bewatering over als de voorspelde neerslag boven de drempel ligt.",
    tipSunset: "Start de bewatering pas na zonsondergang om verdamping te minimaliseren.",
    tipSoilMoisture: "Slaat bewatering over als het bodemvocht boven de drempel ligt. Vereist een gekalibreerde sensor.",
    tipFrost: "Voorkomt bewatering bij temperaturen onder de drempelwaarde om vorstschade te voorkomen.",
    tipFrostValve: "Opent bij vorst de kleppen zonder de pomp in te schakelen om bevriezing van leidingen te voorkomen.",
    tipRainSensor: "Slaat bewatering automatisch over bij gedetecteerde regen. Ondersteunt digitale en analoge sensoren.",
    tipPump: "Wijst een pomp toe aan deze klep die automatisch samen wordt in- en uitgeschakeld.",
    tipMaxRunTime: "Maximale looptijd in minuten. Beveiligingsfunctie tegen onbedoeld continu bedrijf.",
    tipEnabled: "Indien uitgeschakeld, wordt dit kanaal overgeslagen bij planningen en timer. Handmatige bediening blijft mogelijk.",
    tipTimerDuration: "Duur in minuten dat elk geselecteerd circuit achtereenvolgens wordt bewaterd.",
    tipTimerScheduled: "Indien ingeschakeld, start de timer automatisch op de ingestelde tijd.",
    tipHostname: "Naam van de ESP32 in het netwerk (mDNS). Bereikbaar via http://hostname.local",
    tipNtp: "Tijdserver voor automatische tijdsynchronisatie.",
    tipTimezone: "Tijdzone in POSIX-formaat voor correcte tijdberekening.",
    tipWeatherService: "Selectie van weergegevensprovider.",
    tipMqtt: "MQTT-broker voor integratie in smart home-systemen zoals Home Assistant.",
    tipMqttHA: "Automatische detectie door Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO-pin voor relaismodule. Moet een uitgangspin zijn. Leeg laten of -1 om uit te schakelen.",
    tipButtonPin: "GPIO-pin voor fysieke knop. Input-only pinnen (34-39) vereisen externe weerstand.",
    tipLedPin: "GPIO-pin voor status-LED. Knippert bij automatische bewatering, continu bij handmatig.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Kleppen sluiten bij pompstop",
    stopValvesTip: "Indien actief worden alle kleppen gesloten wanneer de bijbehorende pomp handmatig wordt uitgeschakeld.",
    startPumpOnValveStart: "Pomp inschakelen met kleppen",
    startPumpTip: "Indien actief wordt de toegewezen pomp automatisch ingeschakeld wanneer een klep wordt geopend.",
    timing: "Timing & vertragingen",
    pumpsAutoSwitched: "Pompen worden automatisch geschakeld",
    emergencyActivated: "NOODSTOP Geactiveerd",
    emergencyReleased: "NOODSTOP Ontgrendeld",
    actions: "Acties",
    originManual: "Handmatig",
    originTimer: "Timer",
    originTimetable: "Tijdschema",
    originWeb: "Web UI",
    originButton: "Fysieke knop",
    originMqtt: "MQTT",
    scheduleAction: "Inplannen",
    pleaseSelectChannel: "Selecteer minimaal één kanaal.",
    pleaseSelectTime: "Selecteer een tijdstip.",
    appTitle: "Tuinbewateringssysteem",
    emergencyBannerText: "NOODSTOP ACTIEF! Alle kleppen en pompen zijn uitgeschakeld.",
    total: "Totaal",
    step: "Stap",
    end: "Einde",
    activeSince: "Actief sinds",
    today: "Vandaag",
    tomorrow: "Morgen",
    day: "Dag",
    toggleAll: "Alles omschakelen",
    noCircuits: "Geen circuits",
    logSubtitle: "Bewateringsgebeurtenissen ({count} gebeurtenissen)",
    clearLog: "Geschiedenis wissen",
    clearLogConfirmTitle: "Geschiedenis wissen",
    clearLogConfirmText: "Weet u zeker dat u de hele bewateringsgeschiedenis wilt wissen? Dit kan niet ongedaan worden gemaakt.",
    tipSchedule: "Planning start automatisch op ingeschakelde dagen op de gewenste tijd.",
    emergencyAct: "Noodstop (Aan)",
    emergencyRel: "Noodstop (Uit)",
    scheduled: "Gepland",
    timerScheduledText: "Timer gepland",
    addSchedule: "Nieuwe planning toevoegen",
    deleteSchedule: "Planning verwijderen",
    scheduleTitle: "Planning",
    days: "Dagen",
    everyDay: "elke dag",
    daily: "Dagelijks",
    weekdays: "Ma-Vr",
    weekend: "Za-Zo",
    noDays: "Geen dagen",
    channelDelay: "Pauze tussen zones (sec)",
    tipChannelDelay: "Tijd in seconden dat het systeem pauzeert tussen twee zones.",
    seasonalAdjust: "Seizoensaanpassing (%)",
    tipSeasonalAdjust: "Percentage vermenigvuldiger voor de duur van alle zones (standaard 100%).",
    pumpLeadTime: "Voorlooptijd pomp (sec)",
    tipPumpLeadTime: "Pomp start X seconden voordat de klep opent om druk op te bouwen.",
    pumpLagTime: "Nalooptijd pomp (sec)",
    tipPumpLagTime: "Pomp blijft X seconden doordraaien nadat de klep is gesloten.",
    waterRestrictionsTitle: "Sperperiodes",
    waterRestrictionEnable: "Sperperiodes bij waterschaarste inschakelen",
    waterRestrictionBehavior: "Gedrag bij actieve bewatering",
    tipWaterRestriction: "Blokkeert automatische bewatering tijdens de heetste uren van de dag om verdamping te voorkomen.",
    waterRestrictionAbort: "Lopende cycli direct afbreken",
    waterRestrictionFinish: "Lopende cycli laten voltooien",
    waterRestrictionStartHour: "Begin van sperperiode",
    waterRestrictionEndHour: "Einde van sperperiode",
    waterRestrictionTempThreshold: "Temperatuurdrempel (°C)",
    waterRestrictionTempSource: "Temperatuurbron",
    waterRestrictionWarnManual: "Waarschuwing bij handmatige bewatering",
    tipWaterRestrictionWarnManual: "Toont een bevestigingswaarschuwing bij een poging om handmatig te sproeien tijdens actieve blokkeertijden.",
    waterRestrictionWarnTitle: "Waterbeperking actief!",
    waterRestrictionWarnManualMsg: "Er is momenteel een waterbeperking actief (temperatuur- of tijdsgrenzen overschreden). Wil je de bewatering toch handmatig starten?",
    startAnyway: "Toch starten",
    tempSourceAuto: "Automatisch (Sensor met weer-fallback)",
    tempSourceWeather: "Weerdienst",
    tempSourceSensor: "Lokale sensor",
    serialTimestamps: "Tijdstempels",
    serialAutoscroll: "Automatisch scrollen",
    serialExport: "Uitvoer exporteren",
    serialClear: "Uitvoer wissen",
    serialBack: "Terug",
    serialConnecting: "Verbinden met console...",
    serialConnected: "Seriële console verbonden",
    serialDisconnected: "Console niet verbonden",
    serialOpenNewTab: "Openen in nieuw tabblad",
    weatherEnabled: "Weer ingeschakeld",
    tipWeatherEnabled: "Haalt weergegevens op, toont ze op het dashboard en gebruikt ze voor de bewateringslogica.",
    weatherShowForecast: "Weersverwachting tonen",
    tipWeatherShowForecast: "Toont een tegel met temperatuur, regenkans en weersymbool op het dashboard.",
    weatherForecast: "Huidig weer & verwachting",
    rainRisk: "Regenkans",
    weatherModel: "Weermodel",
    tipWeatherModel: "Specifiek voorspellingsmodel voor Open-Meteo. 'Auto' selecteert automatisch het best passende model.",
    precipitationProbabilityForecast: "Drempel regenkans (%)",
    tipPrecipitationProbabilityForecast: "Slaat bewatering alleen over als de voorspelde regenkans boven deze drempel ligt.",
    considerForecastProbability: "Rekening houden met regenkans",
    tipForecastProbability: "Slaat bewatering alleen over als ook de voorspelde regenkans boven de drempelwaarde ligt.",
    sunsetTime: "Zonsondergang",
    source: "Bron",
    sensor: "Sensor",
    selectFile: "Bestand selecteren...",
    w_clear: "Helder",
    w_partly_cloudy: "Gedeeltelijk bewolkt",
    w_cloudy: "Bewolkt",
    w_fog: "Mist",
    w_drizzle: "Motregen",
    w_rain: "Regen",
    w_snow: "Sneeuw",
    w_rain_showers: "Regenbuien",
    w_thunderstorm: "Onweersbui",
    builtBy: "Ontwikkeld door",
    creditsLicense: "GPLv3-licentie · Open Source",
    creditsViewSource: "Broncode op GitHub",
    soilMin: "Droogwaarde (Min)",
    soilMax: "Vochtwaarde (Max)",
    tipSoilMin: "De gemeten analoge waarde bij kurkdroge aarde (bijv. in de lucht). Hogere waarden betekenen droger.",
    tipSoilMax: "De gemeten analoge waarde bij zeer natte aarde (bijv. in een glas water). Lagere waarden betekenen natter.",
    tipPowerPin: "Optionele GPIO-pin voor stroomvoorziening van de sensor. Kan leeg blijven (-1) bij permanente voeding. Wordt alleen ingeschakeld tijdens meting om corrosie te voorkomen.",
    offset: "Compensatie (Offset)",
    tempOffset: "Temperatuur-offset (°C)",
    humOffset: "Vochtigheids-offset (%)",
    pressOffset: "Luchtdruk-offset (hPa)",
    soilOffset: "Bodemvocht-offset (%)",
    rainOffset: "Regen-offset (%)",
    tipOffset: "Correctiewaarde die wordt opgeteld bij of afgetrokken van meetwaarden (bijv. 1.5 of -2.0).",
    calibrate: "Kalibreren",
    calibTitle: "Kalibratie bodemvochtigheidssensor",
    calibRawValue: "Huidige ADC-waarde",
    calibMinWet: "Nat (100% water)",
    calibMaxDry: "Droog (0% lucht)",
    calibMoisturePreview: "Berekende vochtigheid",
    calibReset: "Standaard herstellen",
    calibApplyWet: "Natwaarde instellen",
    calibApplyDry: "Droogwaarde instellen",
    calibApplyBoth: "Kalibratie opslaan",
    calibInstructions: "Handleiding voor kalibratie:",
    calibStep1: "Houd sensor droog in de lucht -> laat waarde stabiliseren -> 'Huidige waarde als droogwaarde instellen'.",
    calibStep2: "Dompel sensor tot aan de markering in glas water -> 'Huidige waarde als vochtwaarde instellen'.",
    calibStep3: "Klik op 'Kalibratie opslaan' om de kalibratie direct in de ESP32 op te slaan.",
    calibAppliedSuccess: "Kalibratiewaarden succesvol opgeslagen!",
    calibInvalidPin: "Selecteer eerst een geldige GPIO-datapin voor de sensor.",
    powerConstant: "Continue voeding (geen power-pin)",
    powerNotUsed: "Voeding: niet aangesloten",
    setupNewWifi: "Nieuwe Wi-Fi instellen...",
    autoRebootEnabled: "Dagelijkse herstart inschakelen",
    autoRebootHour: "Tijdstip voor herstart",
    tipAutoReboot: "Start de ESP32 dagelijks op een ingesteld tijdstip opnieuw op om geheugenfragmentatie te voorkomen.",
    buttonLock: "Toetsenvergrendeling (fysieke knoppen)",
    tipButtonLock: "Vergrendelt handmatige bediening via knoppen tegen onbedoelde bediening. Bij noodstop heft 3 seconden lang indrukken de noodstop op.",
    statusLedEnabled: "Status-LED inschakelen",
    tipStatusLedEnabled: "Activeert de status-LED voor systeemstatus (OTA, Wi-Fi, noodstop, actieve bewatering, heartbeat).",
    statusLedPin: "Status-LED pin (GPIO)",
    maxLogEntries: "Max. logboekvermeldingen",
    tipMaxLogEntries: "Maximaal aantal weer te geven/op te slaan logboekvermeldingen (1-60).",
    appName: "App-naam",
    backupWarningTitle: "Fabrieksreset",
    backupWarningText: "Let op: dit wist alle instellingen definitief. Wilt u voor het resetten een back-up downloaden?",
    downloadBackup: "Backup downloaden",
    proceedReset: "Resetten",
    activeLevel: "Actief niveau",
    tipActiveLevel: "Bepaalt het actieve niveau voor regen: Active-Low (0V bij regen) of Active-High (3.3V bij regen).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Luchttemperatuur & luchtvochtigheid (BME280 ook luchtdruk).\\nSOIL_ANALOG/CAPACITIVE: Bodemvochtigheid.\\nDS18B20: Bodemtemperatuur.\\nRAIN_ANALOG/DIGITAL: Directe regenval.",
    tipDataPin: "De GPIO-pin van de ESP32 waarop de datalijn van de sensor is aangesloten.",
    tipI2cAddress: "Het I²C-adres van de sensor (bijv. 0x76 of 0x44). Indien leeg (-1), wordt de standaardwaarde gebruikt.",
    rainSensorThreshold: "Regensensordrempel (%)",
    unknown: "Onbekend",
    inactive: "Inactief",
    scanning: "Netwerken zoeken...",
    noNetworks: "Geen netwerken gevonden",
    scanFailed: "Zoeken mislukt",
    pinmapLoadError: "Fout bij laden van pinoverzicht",
    rr_POWERON_RESET: "Inschakelreset / Koude start",
    rr_SW_RESET: "Software-herstart",
    rr_OWDT_RESET: "Watchdog-reset",
    rr_DEEPSLEEP_RESET: "Ontwaken uit diepe slaap",
    rr_SDIO_RESET: "SDIO-reset",
    rr_TG0WDT_SYS_RESET: "Systeemreset Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Systeemreset Timer Group 1",
    rr_RTCWDT_SYS_RESET: "RTC Watchdog systeemreset",
    rr_INTRUSION_RESET: "Inbraakreset",
    rr_TGWDT_CPU_RESET: "Timer Group Watchdog CPU-reset",
    rr_SW_CPU_RESET: "Software CPU-reset",
    rr_RTCWDT_CPU_RESET: "RTC CPU-reset",
    rr_RTCWDT_BROWN_OUT_RESET: "Spanningsval RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "RTC-reset",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sectie",
    diffParam: "Parameter",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Doorstroomsensor",
    flowSensorLong: "Doorstroomsensor & debietmeter",
    flowRate: "Debiet",
    todayVolume: "Vandaag",
    sessionVolume: "Huidige bewatering",
    totalVolume: "Totaal volume",
    pulsesPerLiter: "Pulsen / liter (K-factor)",
    tipPulsesPerLiter: "Kalibratiewaarde van de doorstroomsensor in pulsen per liter (bijv. 450 voor YF-S201).",
    minFlowThreshold: "Min. debietdrempel (L/min)",
    tipMinFlowThreshold: "Minimale stroomsnelheid om waterstroming te registreren.",
    leakProtection: "Leidingsbreuk- & lekbeveiliging",
    tipLeakProtection: "Activeert noodstop als er stroming wordt gedetecteerd zonder open kleppen (buisbreuk of lek).",
    leakNoDemandTimeout: "Lek-timeout zonder klep (sec)",
    tipLeakNoDemandTimeout: "Tijd in seconden dat doorstroming zonder open kleppen wordt getolereerd voor de noodstop afgaat.",
    dryRunProtection: "Droogloopbeveiliging pomp",
    tipDryRunProtection: "Activeert noodstop als een pomp draait zonder geregistreerde waterstroom (lege tank/aanzuigprobleem).",
    dryRunTimeout: "Droogloop-timeout pomp (sec)",
    tipDryRunTimeout: "Tijd in seconden zonder waterstroom bij draaiende pomp tot veiligheidsuitschakeling.",
    resetFlow: "Tellers resetten",
    resetFlowToday: "Vandaag resetten",
    resetFlowTotal: "Totaal resetten",
    resetFlowTodayConfirm: "Wilt u het vandaag gemeten watervolume resetten naar 0?",
    resetFlowTotalConfirm: "Wilt u het cumulatieve levensduur-watervolume resetten naar 0?",
    leakAlertUnintended: "LEK GEDETECTEERD: Stroming zonder open kleppen!",
    leakAlertDryRun: "DROOGLOOP: Pomp actief zonder waterstroom!",
    enableFlowLogic: "Doorstroomlogica inschakelen",
    tipEnableFlowLogic: "Wanneer ingeschakeld, wordt de onderstaande doorstroomsensorlogica toegepast.",
    synchronousWatering: "Synchrone bewatering (parallelle modus)",
    tipSynchronousWatering: "Wanneer ingeschakeld, openen alle geselecteerde zones tegelijk en sluiten individueel na hun looptijd. Indien uitgeschakeld lopen zones sequentieel achter elkaar.",
    shtHeater: "Sensorverwarming (anti-condens)",
    tipShtHeater: "Activeert de interne verwarming van de SHT3x/4x (SHT30/31/35, SHT40/41/45) om vocht of condenswater op het sensormembraan te verdampen.",
    heatNow: "Nu verwarmen",
    heating: "Verwarmen...",
    cooling: "Afkoelen...",
    heaterDuration: "Verwarmingsduur",
    tipHeaterDuration: "Duur van verwarming in seconden (aanbevolen: 5-20s).",
    heaterAuto: "Automatische ontwaseming",
    tipHeaterAuto: "Schakelt de verwarming automatisch in volgens een schema of bij hoge luchtvochtigheid.",
    heaterMode: "Triggermodus",
    tipHeaterMode: "Kies of de verwarming op schema, op vochtigheidsdrempel of beide triggert.",
    heaterModeSchedule: "Tijdschema (vaste tijd)",
    heaterModeThreshold: "Vochtigheidsdrempel (> X%)",
    heaterModeBoth: "Beide (schema en drempel)",
    heaterTime: "Verwarmingstijd",
    tipHeaterTime: "Tijdstip (UU:MM) waarop de verwarming 's nachts start om condens te verwijderen.",
    heaterThreshold: "Vochtigheidsdrempel (%)",
    tipHeaterThreshold: "Verwarming starten wanneer de relatieve vochtigheid deze waarde bereikt of overschrijdt.",
    heaterCooldown: "Wachttijd / Cooldown (min)",
    tipHeaterCooldown: "Minimale pauze tussen twee automatische verwarmingscycli om herhaalde lussen te voorkomen.",
    heaterStarted: "Sensorverwarming geactiveerd",
    heaterFailed: "Verwarming kon niet worden gestart",
    heaterSensorOffline: "Sensor niet gevonden of offline",
    heaterCompleted: "Verwarming voltooid, sensor koelt af",
  },
  // MARK: danish
  da: {
    dashboard: "Betjeningspanel",
    timer: "Timer",
    schedule: "Tidsplan",
    settings: "Indstillinger",
    system: "System",
    emergency: "NØDSTOP",
    emergencyRelease: "Frigiv nødstop",
    temperature: "Temperatur",
    humidity: "Luftfugtighed",
    soilMoisture: "Jordfugtighed",
    rainPast: "Nedbør",
    rainForecast: "Vejrudsigt",
    channels: "Kanaler",
    sensors: "Sensorer",
    network: "Netværk",
    weather: "Vejr",
    logic: "Logik",
    automation: "Automatisering",
    mqtt: "MQTT",
    on: "TÆNDT",
    off: "SLUKKET",
    save: "Gem",
    cancel: "Annuller",
    close: "Luk",
    pinmap: "Pin-oversigt",
    pinMapTitle: "GPIO Pin-oversigt ESP32-WROOM",
    pinMapType: "Type",
    pinMapStatus: "Status / Tildeling",
    pinMapUnused: "Ingen pins tildelt",
    start: "Start",
    stop: "Stop",
    duration: "Varighed",
    min: "min",
    enabled: "Aktiveret",
    disabled: "Deaktiveret",
    name: "Navn",
    type: "Type",
    valve: "Ventil",
    pump: "Pumpe",
    action: "Handling",
    relayPin: "Relæ-pin",
    buttonPin: "Knap-pin",
    ledPin: "LED-pin",
    maxRunTime: "Maks. driftstid (minutter)",
    pumpAssignment: "Pumpe-tildeling",
    none: "Ingen",
    addChannel: "Tilføj kanal",
    removeChannel: "Fjern kanal",
    saved: "Gemt!",
    channelLabel: "Kanal",
    sensorLabel: "Sensor",
    maxNineChannels: "Maksimalt 9 kanaler muligt",
    maxSixSensors: "Maksimalt 6 sensorer muligt",
    minOneChannel: "Mindst én kanal er påkrævet",
    tipSensorEnabled: "Aktivér eller deaktiver denne sensor",
    reloadTitleUpdate: "Genindlæs for at opdatere titler",
    espTime: "ESP-tid",
    error: "Fejl",
    timerSettings: "Timerindstillinger",
    scheduleTime: "Starttid",
    selectChannels: "Vælg kanaler",
    startNow: "Start nu",
    stopAll: "Stop alle",
    monday: "Mandag",
    tuesday: "Tirsdag",
    wednesday: "Onsdag",
    thursday: "Torsdag",
    friday: "Fredag",
    saturday: "Lørdag",
    sunday: "Søndag",
    mon: "Mandag",
    tue: "Tirsdag",
    wed: "Onsdag",
    thu: "Torsdag",
    fri: "Fredag",
    sat: "Lørdag",
    sun: "Søndag",
    active: "Aktiv",
    time: "Tid",
    edit: "Rediger",
    moveUp: "Flyt op",
    moveDown: "Flyt ned",
    deleteEntry: "Slet",
    hostname: "Værtsnavn",
    ntpServer: "NTP-server",
    timezone: "Tidszone",
    offlineMode: "Offline-tilstand",
    tipOfflineMode: "Deaktiverer Wi-Fi-forbindelsesforsøg ved opstart og starter Access Point permanent til lokal styring.",
    syncTime: "Synkroniser systemtid",
    syncTimeBtn: "Synkroniser nu",
    syncTimeTip: "Justerer ESP32-uret med systemtiden fra din browser eller NTP-server.",
    timeSyncedNtp: "Tid synkroniseret med NTP-server!",
    timeSyncedManual: "Tid synkroniseret med browser!",
    ssid: "SSID",
    password: "Adgangskode",
    connect: "Forbind",
    scanNetworks: "Søg netværk",
    weatherService: "Vejrtjeneste",
    lastWeatherUpdate: "Sidst opdateret",
    windSpeed: "Vindhastighed",
    soilMoistureSim: "Jordfugtighed (sim.)",
    soilTempSim: "Jordtemp. (sim.)",
    apiKey: "API-nøgle",
    latitude: "Breddegrad",
    longitude: "Længdegrad",
    apPassword: "Access Point adgangskode",
    durationPast: "Tidligere nedbør (timer)",
    durationForecast: "Nedbørsudsigt (timer)",
    autoMode: "Automatisk tilstand",
    considerRain: "Tag højde for regn",
    considerForecast: "Tag højde for vejrudsigt",
    precipitationThreshold: "Nedbørsgrænse (mm)",
    forecastThreshold: "Prognosegrænse (mm)",
    considerSunset: "Tag højde for solnedgang",
    mqttEnabled: "MQTT aktiveret",
    mqttServer: "Broker",
    mqttPort: "Port",
    mqttUser: "Brugernavn",
    mqttPassword: "Adgangskode",
    mqttTopic: "Emne-præfiks",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Forbundet",
    mqttDisconnected: "Afbrudt",
    notConnected: "Ikke forbundet",
    restart: "Genstart",
    reset: "Fabriksnulstilling",
    downloadConfig: "Download konfiguration",
    uploadConfig: "Upload konfiguration",
    resetConfirm: "Vil du virkelig nulstille alle indstillinger?",
    restartConfirm: "Genstart ESP32?",
    confirm: "Bekræft",
    version: "Version",
    ip: "IP-adresse",
    gateway: "Gateway",
    subnet: "Subnetmaske",
    macAddr: "MAC-adresse",
    chipModel: "Chipmodel",
    uptime: "Oppetid",
    freeHeap: "Ledig hukommelse (Heap)",
    minFreeHeap: "Min. ledig RAM",
    flashSize: "Flash-størrelse",
    cpuTemp: "CPU-temperatur",
    maxAllocHeap: "Største ledige blok",
    flashSpeed: "Flash-hastighed",
    flashMode: "Flash-tilstand",
    resetReasonLabel: "Årsag til sidste genstart",
    rr_poweron: "Opstart (Power-on)",
    rr_ext: "Ekstern reset-pin",
    rr_sw: "Software-genstart",
    rr_panic: "Softwarefejl / Kernel-panik",
    rr_wdt: "Watchdog-genstart",
    rr_deepsleep: "Vågnet fra dyb dvale",
    rr_brownout: "Spændingsfald (Brownout)",
    rr_unknown: "Ukendt",
    cpuFreq: "CPU-frekvens",
    filesystem: "Filsystem",
    sensorType: "Sensortype",
    dataPin: "Datapin",
    powerPin: "Strømpin",
    i2cAddress: "I2C-adresse",
    addSensor: "Tilføj sensor",
    removeSensor: "Fjern sensor",
    available: "Tilgængelig",
    unavailable: "Ikke tilgængelig",
    rebootRecommended: "Genstart anbefales",
    emergencyActive: "NØDSTOP AKTIVT",
    wateringActive: "Vanding aktiv",
    noSensors: "Ingen sensorer konfigureret",
    refreshWeather: "Opdater vejr",
    webserial: "WebSerial",
    pinWarning: "Pin-advarsel",
    pinInUse: "Pin er allerede i brug",
    wifiConnected: "Forbundet",
    signal: "Signal",
    wifi: "Wi-Fi",
    log: "Historik",
    noLogEntries: "Ingen vandingshændelser registreret endnu.",
    logChannel: "Kanal",
    logStart: "Start",
    logEnd: "Slut",
    logDuration: "Varighed",
    logOrigin: "Kilde",
    logDate: "Dato",
    timerDuration: "Timervarighed (minutter)",
    timerScheduled: "Planlagt start",
    soilMoistureMode: "Tag højde for jordfugtighed",
    soilMoistureThreshold: "Grænseværdi jordfugtighed (%)",
    frostProtection: "Frostbeskyttelse",
    frostTemperature: "Frosttemperatur (°C)",
    frostValveProtection: "Ventil-frostbeskyttelse (åbn ventiler uden pumpe)",
    rainSensor: "Regnsensor",
    rainSensorPin: "Regnsensor GPIO-pin",
    rainSensorActiveHigh: "Regnsensor Active-High",
    useRainSensor: "Brug regnsensor",
    nextSchedule: "Næste tidsplan",
    noSchedule: "Ingen tidsplan aktiv",
    recentActivity: "Seneste aktivitet",
    noWeatherData: "Ingen data",
    customTz: "Brugerdefineret tidszone (POSIX)",
    selectSensor: "Vælg sensor",
    noSensorAvailable: "Ingen sensor tilgængelig",
    soilSensorSelect: "Jordsensor",
    tipSensor: "Vælg sensor til at måle denne kanal",
    tipAction: "Handling",
    tipChannelType: "Kanaltype (pumpe eller ventil)",
    rainMin: "Min. regn",
    rainMax: "Maks. regn",
    tipRainMin: "Minimum regnmængde for forsinkelse",
    tipRainMax: "Regnmængde til at springe vanding helt over",
    resetAllSchedules: "Nulstil alle tidsplaner",
    resetSchedulesConfirmTitle: "Nulstil tidsplaner",
    resetSchedulesConfirmText: "Er du sikker på, at du vil slette alle tidsplaner? Dette nulstiller alle tider og ugedage.",
    tipStopValves: "Hvis aktiveret: Ved manuel slukning af en pumpe lukkes alle ventiler, der bruger denne pumpe, automatisk.",
    tipAutoMode: "Hvis aktiveret, springes tidsplaner over under visse betingelser (regn, frost, jordfugtighed).",
    tipRain: "Springer vanding over, hvis den målte nedbør overstiger grænsen.",
    tipForecast: "Springer vanding over, hvis den forudsagte nedbør overstiger grænsen.",
    tipSunset: "Start kun vanding efter solnedgang for at minimere fordampning.",
    tipSoilMoisture: "Springer vanding over, hvis jordfugtigheden overstiger grænsen. Kræver en kalibreret sensor.",
    tipFrost: "Forhindrer vanding ved temperaturer under grænsen for at undgå frostskader.",
    tipFrostValve: "Åbner ventilerne under frost uden at tænde pumpen for at forhindre frysning af rør.",
    tipRainSensor: "Springer automatisk vanding over ved detekteret regn. Understøtter digitale og analoge sensorer.",
    tipPump: "Tilknytter en pumpe til denne ventil, som automatisk tændes og slukkes sammen.",
    tipMaxRunTime: "Maksimal driftstid i minutter. Sikkerhedsfunktion mod utilsigtet kontinuerlig drift.",
    tipEnabled: "Hvis deaktiveret, springes denne kanal over i tidsplaner og timer. Manuel styring er stadig mulig.",
    tipTimerDuration: "Varighed i minutter, som hver valgt zone vandes sekventielt.",
    tipTimerScheduled: "Hvis aktiveret, starter timeren automatisk på det indstillede tidspunkt.",
    tipHostname: "Navn på ESP32 på netværket (mDNS). Tilgængelig på http://hostname.local",
    tipNtp: "Tidsserver til automatisk tidssynkronisering.",
    tipTimezone: "Tidszone i POSIX-format til korrekt tidsberegning.",
    tipWeatherService: "Valg af vejrdataudbyder.",
    tipMqtt: "MQTT-broker til integration i smart home-systemer som Home Assistant.",
    tipMqttHA: "Automatisk registrering af Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO-pin til relæmodul. Skal være en udgangspin. Lad stå tomt eller -1 for at deaktivere.",
    tipButtonPin: "GPIO-pin til fysisk knap. Input-only pins (34-39) kræver ekstern modstand.",
    tipLedPin: "GPIO-pin til status-LED. Blinker under automatisk vanding, konstant ved manuel.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Luk ventiler ved pumpestop",
    stopValvesTip: "Hvis aktiv, lukkes alle ventiler, når den tilknyttede pumpe stoppes manuelt.",
    startPumpOnValveStart: "Start pumpe med ventiler",
    startPumpTip: "Hvis aktiv, tændes den tildelte pumpe automatisk, når en ventil åbnes.",
    timing: "Timing & forsinkelser",
    pumpsAutoSwitched: "Pumper styres automatisk",
    emergencyActivated: "NØDSTOP Aktiveret",
    emergencyReleased: "NØDSTOP Frigivet",
    actions: "Handlinger",
    originManual: "Manuel",
    originTimer: "Timer",
    originTimetable: "Tidsplan",
    originWeb: "Web UI",
    originButton: "Fysisk knap",
    originMqtt: "MQTT",
    scheduleAction: "Planlæg",
    pleaseSelectChannel: "Vælg venligst mindst én kanal.",
    pleaseSelectTime: "Vælg venligst et tidspunkt.",
    appTitle: "Havevandingssystem",
    emergencyBannerText: "NØDSTOP AKTIVT! Alle ventiler og pumper er slukket.",
    total: "I alt",
    step: "Trin",
    end: "Slut",
    activeSince: "Aktiv siden",
    today: "I dag",
    tomorrow: "I morgen",
    day: "Dag",
    toggleAll: "Skift alle",
    noCircuits: "Ingen kredsløb",
    logSubtitle: "Vandingshændelser ({count} hændelser)",
    clearLog: "Ryd historik",
    clearLogConfirmTitle: "Ryd historik",
    clearLogConfirmText: "Er du sikker på, at du vil rydde hele vandingshistorikken? Dette kan ikke fortrydes.",
    tipSchedule: "Tidsplanen starter automatisk på aktiverede dage på det ønskede tidspunkt.",
    emergencyAct: "Nødstop (Til)",
    emergencyRel: "Nødstop (Fra)",
    scheduled: "Planlagt",
    timerScheduledText: "Timer planlagt",
    addSchedule: "Tilføj ny tidsplan",
    deleteSchedule: "Slet tidsplan",
    scheduleTitle: "Tidsplan",
    days: "Dage",
    everyDay: "hver dag",
    daily: "Dagligt",
    weekdays: "Man-Fre",
    weekend: "Lør-Søn",
    noDays: "Ingen dage",
    channelDelay: "Pause mellem zoner (sek)",
    tipChannelDelay: "Tid i sekunder systemet venter mellem to zoner.",
    seasonalAdjust: "Sæsonkorrektion (%)",
    tipSeasonalAdjust: "Procentvis multiplikator for varigheden af alle zoner (standard 100%).",
    pumpLeadTime: "Pumpe-fortid (sek)",
    tipPumpLeadTime: "Pumpe starter X sekunder før ventilen åbner for at opbygge tryk.",
    pumpLagTime: "Pumpe-eftertid (sek)",
    tipPumpLagTime: "Pumpen kører videre i X sekunder efter ventilen er lukket.",
    waterRestrictionsTitle: "Spærretider",
    waterRestrictionEnable: "Aktiver spærretider ved vandmangel",
    waterRestrictionBehavior: "Adfærd under aktiv vanding",
    tipWaterRestriction: "Blokerer automatisk vanding i dagens varmeste timer for at undgå fordampning og forbrændinger.",
    waterRestrictionAbort: "Afbryd igangværende cyklusser med det samme",
    waterRestrictionFinish: "Lad igangværende cyklusser køre færdig",
    waterRestrictionStartHour: "Start på spærretid",
    waterRestrictionEndHour: "Slut på spærretid",
    waterRestrictionTempThreshold: "Temperaturgrænseværdi (°C)",
    waterRestrictionTempSource: "Temperaturkilde",
    waterRestrictionWarnManual: "Advarsel ved manuel vanding",
    tipWaterRestrictionWarnManual: "Viser en bekræftelsesadvarsel ved forsøg på manuel vanding under aktive spærretider.",
    waterRestrictionWarnTitle: "Vandingsforbud aktivt!",
    waterRestrictionWarnManualMsg: "Der er i øjeblikket et vandingsforbud aktivt (temperatur- eller tidsgrænser overskredet). Vil du starte vandingen manuelt alligevel?",
    startAnyway: "Start alligevel",
    tempSourceAuto: "Automatisk (Sensor med vejr-reserve)",
    tempSourceWeather: "Vejrtjeneste",
    tempSourceSensor: "Lokal sensor",
    serialTimestamps: "Tidsstempler",
    serialAutoscroll: "Automatisk rulning",
    serialExport: "Eksporter output",
    serialClear: "Ryd output",
    serialBack: "Tilbage",
    serialConnecting: "Forbinder til konsol...",
    serialConnected: "Seriel konsol forbundet",
    serialDisconnected: "Konsol afbrudt",
    serialOpenNewTab: "Åbn i ny fane",
    weatherEnabled: "Vejr aktiveret",
    tipWeatherEnabled: "Henter vejrdata, viser dem på instrumentbrættet og bruger dem til vandingslogikken.",
    weatherShowForecast: "Vis vejrudsigt",
    tipWeatherShowForecast: "Viser et felt med temperatur, regnsandsynlighed og vejrikon på betjeningspanelet.",
    weatherForecast: "Aktuelt vejr & vejrudsigt",
    rainRisk: "Regnsandsynlighed",
    weatherModel: "Vejrmodel",
    tipWeatherModel: "Specifik prognosemodel til Open-Meteo. 'Auto' vælger automatisk den bedst egnede model.",
    precipitationProbabilityForecast: "Grænse for regnsandsynlighed (%)",
    tipPrecipitationProbabilityForecast: "Springer kun vanding over, hvis den forudsagte regnsandsynlighed overstiger denne grænse.",
    considerForecastProbability: "Tag højde for regnsandsynlighed",
    tipForecastProbability: "Springer kun vanding over, hvis også den forudsagte regnsandsynlighed er over grænseværdien.",
    sunsetTime: "Solnedgang",
    source: "Kilde",
    sensor: "Sensor",
    selectFile: "Vælg fil...",
    w_clear: "Skyfrit",
    w_partly_cloudy: "Delvist skyet",
    w_cloudy: "Skyet",
    w_fog: "Tåge",
    w_drizzle: "Støvregn",
    w_rain: "Regn",
    w_snow: "Sne",
    w_rain_showers: "Regnbyger",
    w_thunderstorm: "Tordenvejr",
    builtBy: "Udviklet af",
    creditsLicense: "GPLv3-licens · Open Source",
    creditsViewSource: "Se kildekode på GitHub",
    soilMin: "Tørværdi (Min)",
    soilMax: "Vådværdi (Maks)",
    tipSoilMin: "Den målte analoge værdi ved helt tør jord (f.eks. i luften). Højere værdier betyder mere tørt.",
    tipSoilMax: "Den målte analoge værdi ved meget våd jord (f.eks. i et glas vand). Lavere værdier betyder mere vådt.",
    tipPowerPin: "Valgfri GPIO-pin til strømforsyning af sensoren. Kan efterlades tom (-1), hvis den forsynes permanent. Tændes kun under måling for at forhindre korrosion.",
    offset: "Forskydning (Offset)",
    tempOffset: "Temperatur-offset (°C)",
    humOffset: "Fugtigheds-offset (%)",
    pressOffset: "Lufttryk-offset (hPa)",
    soilOffset: "Jordfugt-offset (%)",
    rainOffset: "Regn-offset (%)",
    tipOffset: "Korrektionsværdi tilføjet til eller trukket fra målte værdier (f.eks. 1.5 eller -2.0).",
    calibrate: "Kalibrer",
    calibTitle: "Kalibrering af jordfugtighedssensor",
    calibRawValue: "Aktuel ADC-råværdi",
    calibMinWet: "Våd (100% vand)",
    calibMaxDry: "Tør (0% luft)",
    calibMoisturePreview: "Beregnet fugtighed",
    calibReset: "Nulstil værdier",
    calibApplyWet: "Sæt som våd værdi",
    calibApplyDry: "Sæt som tør værdi",
    calibApplyBoth: "Gem kalibrering",
    calibInstructions: "Vejledning til kalibrering:",
    calibStep1: "Hold sensoren tør i luften -> lad værdien stabilisere sig -> 'Sæt aktuel værdi som tørværdi'.",
    calibStep2: "Dyp sensoren ned i et glas vand -> 'Sæt aktuel værdi som vådværdi'.",
    calibStep3: "Tryk på 'Gem kalibrering' for at gemme kalibreringen direkte i ESP32.",
    calibAppliedSuccess: "Kalibreringsværdier er gemt!",
    calibInvalidPin: "Vælg venligst en gyldig GPIO-datapin for sensoren først.",
    powerConstant: "Konstant strøm (ingen power-pin)",
    powerNotUsed: "Strøm: ikke tilsluttet",
    setupNewWifi: "Opret nyt Wi-Fi...",
    autoRebootEnabled: "Aktiver daglig genstart",
    autoRebootHour: "Tidspunkt for genstart",
    tipAutoReboot: "Genstarter ESP32 dagligt på et fastsat tidspunkt for at forhindre hukommelsesfragmentering.",
    buttonLock: "Knaplås (fysiske knapper)",
    tipButtonLock: "Låser manuel betjening via fysiske knapper mod utilsigtet brug. Ved nødstop ophæver 3 sekunders tryk fortsat nødstoppet.",
    statusLedEnabled: "Aktiver status-LED",
    tipStatusLedEnabled: "Aktiverer status-LED til visning af systemtilstand (OTA, Wi-Fi, nødstop, aktiv vanding, heartbeat).",
    statusLedPin: "Status-LED pin (GPIO)",
    maxLogEntries: "Maks. logposter",
    tipMaxLogEntries: "Maksimalt antal logposter, der skal vises/gemmes (1-60).",
    appName: "App-navn",
    backupWarningTitle: "Fabriksnulstilling",
    backupWarningText: "Advarsel: Dette sletter alle indstillinger permanent. Vil du downloade en sikkerhedskopi, før du fortsætter?",
    downloadBackup: "Download backup",
    proceedReset: "Nulstil",
    activeLevel: "Aktivt niveau",
    tipActiveLevel: "Bestemmer det aktive niveau for regn: Active-Low (0V ved regn) eller Active-High (3.3V ved regn).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Lufttemperatur & luftfugtighed (BME280 også lufttryk).\\nSOIL_ANALOG/CAPACITIVE: Jordfugtighed.\\nDS18B20: Jordtemperatur.\\nRAIN_ANALOG/DIGITAL: Direkte regn.",
    tipDataPin: "GPIO-pinnen på ESP32, som sensorens datalinje er tilsluttet.",
    tipI2cAddress: "Sensorens I²C-adresse (f.eks. 0x76 eller 0x44). Hvis tom (-1), bruges standarden.",
    rainSensorThreshold: "Regnsensor grænseværdi (%)",
    unknown: "Ukendt",
    inactive: "Inaktiv",
    scanning: "Søger efter netværk...",
    noNetworks: "Ingen netværk fundet",
    scanFailed: "Søgning mislykkedes",
    pinmapLoadError: "Fejl ved indlæsning af pin-oversigt",
    rr_POWERON_RESET: "Opstart / Koldstart",
    rr_SW_RESET: "Software-genstart",
    rr_OWDT_RESET: "Watchdog-genstart",
    rr_DEEPSLEEP_RESET: "Vågnet fra dyb dvale",
    rr_SDIO_RESET: "SDIO-genstart",
    rr_TG0WDT_SYS_RESET: "Timergruppe 0 systemgenstart",
    rr_TG1WDT_SYS_RESET: "Timergruppe 1 systemgenstart",
    rr_RTCWDT_SYS_RESET: "RTC Watchdog systemgenstart",
    rr_INTRUSION_RESET: "Indbrudsgenstart",
    rr_TGWDT_CPU_RESET: "Timergruppe Watchdog CPU-genstart",
    rr_SW_CPU_RESET: "Software CPU-genstart",
    rr_RTCWDT_CPU_RESET: "RTC CPU-genstart",
    rr_RTCWDT_BROWN_OUT_RESET: "Spændingsfald RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "RTC-genstart",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sektion",
    diffParam: "Parameter",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Gennemstrømning",
    flowSensorLong: "Gennemstrømningssensor & vandmåler",
    flowRate: "Flowhastighed",
    todayVolume: "I dag",
    sessionVolume: "Igangværende vanding",
    totalVolume: "Samlet volumen",
    pulsesPerLiter: "Impulser / liter (K-faktor)",
    tipPulsesPerLiter: "Kalibreringsværdi for flowmåleren i impulser pr. liter (f.eks. 450 for YF-S201).",
    minFlowThreshold: "Min. flowgrænse (L/min)",
    tipMinFlowThreshold: "Minimal flowhastighed for registrering af vandgennemstrømning.",
    leakProtection: "Rørbrud- & lækagebeskyttelse",
    tipLeakProtection: "Udløser nødstop hvis der registreres vandgennemstrømning uden aktive ventiler (rørbrud eller utæthed).",
    leakNoDemandTimeout: "Lækage-timeout uden ventil (sek.)",
    tipLeakNoDemandTimeout: "Varighed i sekunder gennemstrømning tolereres uden åbne ventiler før nødstop udløses.",
    dryRunProtection: "Tørløbsbeskyttelse for pumpe",
    tipDryRunProtection: "Udløser nødstop hvis en pumpe kører uden vandgennemstrømning (tom cisterne).",
    dryRunTimeout: "Tørløbs-timeout pumpe (sek.)",
    tipDryRunTimeout: "Varighed i sekunder uden vandgennemstrømning ved tændt pumpe indtil sikkerhedsstop.",
    resetFlow: "Nulstil tællere",
    resetFlowToday: "Nulstil i dag",
    resetFlowTotal: "Nulstil samlet",
    resetFlowTodayConfirm: "Vil du nulstille dagens registrerede vandmængde til 0?",
    resetFlowTotalConfirm: "Vil du nulstille den samlede livstidsvandmængde til 0?",
    leakAlertUnintended: "LÆKAGE REGISTRERET: Flow uden åbne ventiler!",
    leakAlertDryRun: "TØRLØB: Pumpe aktiv uden vandgennemstrømning!",
    enableFlowLogic: "Aktivér flowlogik",
    tipEnableFlowLogic: "Når aktiveret, anvendes den efterfølgende flowmålerlogik.",
    synchronousWatering: "Synkron vanding (parallel tilstand)",
    tipSynchronousWatering: "Når aktiveret, åbner alle valgte zoner samtidigt og lukker individuelt efter udløbet tid. Hvis deaktiveret, kører zonerne sekventielt efter hinanden.",
    shtHeater: "Sensorvarmer (afdugning)",
    tipShtHeater: "Aktiverer den interne varmer i SHT3x/4x (SHT30/31/35, SHT40/41/45) for at fordampe fugt eller kondensvand fra sensormembranen.",
    heatNow: "Opvarm nu",
    heating: "Varmer...",
    cooling: "Køler ned...",
    heaterDuration: "Varmetid",
    tipHeaterDuration: "Varighed af opvarmning i sekunder (anbefalet: 5-20s).",
    heaterAuto: "Automatisk afdugning",
    tipHeaterAuto: "Aktiverer automatisk opvarmning efter tidsplan eller ved høj luftfugtighed.",
    heaterMode: "Udløsertilstand",
    tipHeaterMode: "Vælg om opvarmning udløses af tidsplan, fugtighedstærskel eller begge dele.",
    heaterModeSchedule: "Tidsplan (fast tid)",
    heaterModeThreshold: "Fugtighedsgrænse (> X%)",
    heaterModeBoth: "Begge (tidsplan og grænse)",
    heaterTime: "Opvarmningstidspunkt",
    tipHeaterTime: "Tidspunkt (TT:MM), hvor opvarmningen starter om natten for at fjerne kondens.",
    heaterThreshold: "Fugtighedsgrænse (%)",
    tipHeaterThreshold: "Udløs opvarmning, når den relative luftfugtighed når eller overstiger denne værdi.",
    heaterCooldown: "Ventetid / Cooldown (min)",
    tipHeaterCooldown: "Minimumspause mellem to automatiske varmecyklusser for at forhindre konstante loops.",
    heaterStarted: "Sensorvarmer aktiveret",
    heaterFailed: "Kunne ikke aktivere varmer",
    heaterSensorOffline: "Sensor ikke fundet eller offline",
    heaterCompleted: "Opvarmning færdig, sensor køler ned",
  },
  // MARK: polish
  pl: {
    dashboard: "Pulpit nawigacyjny",
    timer: "Minutnik",
    schedule: "Harmonogram",
    settings: "Ustawienia",
    system: "System",
    emergency: "ZATRZYMANIE AWARYJNE",
    emergencyRelease: "Odblokuj zatrzymanie awaryjne",
    temperature: "Temperatura",
    humidity: "Wilgotność",
    soilMoisture: "Wilgotność gleby",
    rainPast: "Opady",
    rainForecast: "Prognoza",
    channels: "Kanały",
    sensors: "Czujniki",
    network: "Sieć",
    weather: "Pogoda",
    logic: "Logika",
    automation: "Automatyzacja",
    mqtt: "MQTT",
    on: "WŁ.",
    off: "WYŁ.",
    save: "Zapisz",
    cancel: "Anuluj",
    close: "Zamknij",
    pinmap: "Mapa pinów",
    pinMapTitle: "Mapa pinów GPIO ESP32-WROOM",
    pinMapType: "Typ",
    pinMapStatus: "Status / Przypisanie",
    pinMapUnused: "Brak przypisanych pinów",
    start: "Start",
    stop: "Stop",
    duration: "Czas trwania",
    min: "min",
    enabled: "Włączone",
    disabled: "Wyłączone",
    name: "Nazwa",
    type: "Typ",
    valve: "Zawór",
    pump: "Pompa",
    action: "Akcja",
    relayPin: "Pin przekaźnika",
    buttonPin: "Pin przycisku",
    ledPin: "Pin diody LED",
    maxRunTime: "Maks. czas pracy (minuty)",
    pumpAssignment: "Przypisanie pompy",
    none: "Brak",
    addChannel: "Dodaj kanał",
    removeChannel: "Usuń kanał",
    saved: "Zapisano!",
    channelLabel: "Kanał",
    sensorLabel: "Czujnik",
    maxNineChannels: "Maksymalnie 9 kanałów",
    maxSixSensors: "Maksymalnie 6 czujników",
    minOneChannel: "Wymagany co najmniej jeden kanał",
    tipSensorEnabled: "Włącz lub wyłącz ten czujnik",
    reloadTitleUpdate: "Przeładuj, aby zaktualizować tytuły",
    espTime: "Czas ESP",
    error: "Błąd",
    timerSettings: "Ustawienia minutnika",
    scheduleTime: "Czas rozpoczęcia",
    selectChannels: "Wybierz kanały",
    startNow: "Rozpocznij teraz",
    stopAll: "Zatrzymaj wszystko",
    monday: "Poniedziałek",
    tuesday: "Wtorek",
    wednesday: "Środa",
    thursday: "Czwartek",
    friday: "Piątek",
    saturday: "Sobota",
    sunday: "Niedziela",
    mon: "Poniedziałek",
    tue: "Wtorek",
    wed: "Środa",
    thu: "Czwartek",
    fri: "Piątek",
    sat: "Sobota",
    sun: "Niedziela",
    active: "Aktywny",
    time: "Czas",
    edit: "Edytuj",
    moveUp: "Przesuń w górę",
    moveDown: "Przesuń w dół",
    deleteEntry: "Usuń",
    hostname: "Nazwa hosta",
    ntpServer: "Serwer NTP",
    timezone: "Strefa czasowa",
    offlineMode: "Tryb offline",
    tipOfflineMode: "Wyłącza próby połączenia z siecią Wi-Fi podczas uruchamiania i uruchamia punkt dostępowy na stałe do sterowania lokalnego.",
    syncTime: "Synchronizuj czas systemowy",
    syncTimeBtn: "Synchronizuj teraz",
    syncTimeTip: "Synchronizuje zegar ESP32 z czasem systemowym przeglądarki lub serwera NTP.",
    timeSyncedNtp: "Czas pomyślnie zsynchronizowany z serwerem NTP!",
    timeSyncedManual: "Czas pomyślnie zsynchronizowany z przeglądarką!",
    ssid: "SSID",
    password: "Hasło",
    connect: "Połącz",
    scanNetworks: "Skanuj sieci",
    weatherService: "Usługa pogodowa",
    lastWeatherUpdate: "Ostatnia aktualizacja",
    windSpeed: "Prędkość wiatru",
    soilMoistureSim: "Wilgotność gleby (sym.)",
    soilTempSim: "Temp. gleby (sym.)",
    apiKey: "Klucz API",
    latitude: "Szerokość geograficzna",
    longitude: "Długość geograficzna",
    apPassword: "Hasło punktu dostępowego",
    durationPast: "Minione opady (godz.)",
    durationForecast: "Prognoza opadów (godz.)",
    autoMode: "Tryb automatyczny",
    considerRain: "Uwzględnij deszcz",
    considerForecast: "Uwzględnij prognozę",
    precipitationThreshold: "Próg opadów (mm)",
    forecastThreshold: "Próg prognozy (mm)",
    considerSunset: "Uwzględnij zachód słońca",
    mqttEnabled: "MQTT włączone",
    mqttServer: "Broker",
    mqttPort: "Port",
    mqttUser: "Użytkownik",
    mqttPassword: "Hasło",
    mqttTopic: "Prefiks tematu",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Połączono",
    mqttDisconnected: "Rozłączono",
    notConnected: "Niepołączony",
    restart: "Uruchom ponownie",
    reset: "Reset do fabrycznych",
    downloadConfig: "Pobierz konfigurację",
    uploadConfig: "Wgraj konfigurację",
    resetConfirm: "Czy na pewno chcesz zresetować wszystkie ustawienia?",
    restartConfirm: "Zrestartować ESP32?",
    confirm: "Potwierdź",
    version: "Wersja",
    ip: "Adres IP",
    gateway: "Brama",
    subnet: "Maska podsieci",
    macAddr: "Adres MAC",
    chipModel: "Model procesora",
    uptime: "Czas pracy",
    freeHeap: "Wolna pamięć (Heap)",
    minFreeHeap: "Min. wolna pamięć RAM",
    flashSize: "Rozmiar pamięci Flash",
    cpuTemp: "Temperatura procesora",
    maxAllocHeap: "Największy wolny blok",
    flashSpeed: "Taktowanie Flash",
    flashMode: "Tryb Flash",
    resetReasonLabel: "Powód ostatniego restartu",
    rr_poweron: "Włączenie zasilania",
    rr_ext: "Zewnętrzny pin resetujący",
    rr_sw: "Restart programowy",
    rr_panic: "Błąd jądra / Panika systemu",
    rr_wdt: "Reset Watchdog",
    rr_deepsleep: "Wybudzenie z głębokiego uśpienia",
    rr_brownout: "Spadek napięcia (Brownout)",
    rr_unknown: "Nieznany",
    cpuFreq: "Taktowanie CPU",
    filesystem: "System plików",
    sensorType: "Typ czujnika",
    dataPin: "Pin danych",
    powerPin: "Pin zasilania",
    i2cAddress: "Adres I2C",
    addSensor: "Dodaj czujnik",
    removeSensor: "Usuń czujnik",
    available: "Dostępny",
    unavailable: "Niedostępny",
    rebootRecommended: "Zalecany restart",
    emergencyActive: "ZATRZYMANIE AWARYJNE AKTYWNE",
    wateringActive: "Nawadnianie aktywne",
    noSensors: "Brak skonfigurowanych czujników",
    refreshWeather: "Odśwież pogodę",
    webserial: "WebSerial",
    pinWarning: "Ostrzeżenie o pinie",
    pinInUse: "Pin jest już zajęty",
    wifiConnected: "Połączono",
    signal: "Sygnał",
    wifi: "Wi-Fi",
    log: "Historia",
    noLogEntries: "Brak zarejestrowanych zdarzeń nawadniania.",
    logChannel: "Kanał",
    logStart: "Początek",
    logEnd: "Koniec",
    logDuration: "Czas trwania",
    logOrigin: "Źródło",
    logDate: "Data",
    timerDuration: "Czas minutnika (minuty)",
    timerScheduled: "Zaplanowany start",
    soilMoistureMode: "Uwzględnij wilgotność gleby",
    soilMoistureThreshold: "Próg wilgotności gleby (%)",
    frostProtection: "Ochrona przed mrozem",
    frostTemperature: "Temperatura przymrozku (°C)",
    frostValveProtection: "Ochrona zaworów przed mrozem (otwórz zawory bez pompy)",
    rainSensor: "Czujnik deszczu",
    rainSensorPin: "Pin GPIO czujnika deszczu",
    rainSensorActiveHigh: "Czujnik deszczu Active-High",
    useRainSensor: "Używaj czujnika deszczu",
    nextSchedule: "Następny harmonogram",
    noSchedule: "Brak aktywnego harmonogramu",
    recentActivity: "Ostatnia aktywność",
    noWeatherData: "Brak danych",
    customTz: "Niestandardowa strefa czasowa (POSIX)",
    selectSensor: "Wybierz czujnik",
    noSensorAvailable: "Brak dostępnego czujnika",
    soilSensorSelect: "Czujnik gleby",
    tipSensor: "Wybierz czujnik do pomiaru tego kanału",
    tipAction: "Działanie",
    tipChannelType: "Typ kanału (pompa lub zawór)",
    rainMin: "Min. opady",
    rainMax: "Maks. opady",
    tipRainMin: "Minimalna ilość opadów do opóźnienia",
    tipRainMax: "Ilość opadów do całkowitego pominięcia nawadniania",
    resetAllSchedules: "Zresetuj wszystkie harmonogramy",
    resetSchedulesConfirmTitle: "Zresetuj harmonogramy",
    resetSchedulesConfirmText: "Czy na pewno chcesz usunąć wszystkie harmonogramy? Spowoduje to zresetowanie wszystkich godzin i dni.",
    tipStopValves: "Jeśli włączone: ręczne wyłączenie pompy automatycznie zamyka wszystkie zawory korzystające z tej pompy.",
    tipAutoMode: "Jeśli włączone, harmonogramy będą pomijane w określonych warunkach (deszcz, mróz, wilgotność gleby).",
    tipRain: "Pomija nawadnianie, jeśli zmierzone opady przekraczają próg.",
    tipForecast: "Pomija nawadnianie, jeśli prognozowane opady przekraczają próg.",
    tipSunset: "Uruchamiaj nawadnianie dopiero po zachodzie słońca, aby zminimalizować parowanie.",
    tipSoilMoisture: "Pomija nawadnianie, jeśli wilgotność gleby przekracza próg. Wymaga skalibrowanego czujnika.",
    tipFrost: "Zapobiega nawadnianiu w temperaturach poniżej progu, aby uniknąć uszkodzeń mrozowych.",
    tipFrostValve: "Otwiera zawory podczas mrozu bez włączania pompy, aby zapobiec zamarzaniu rur.",
    tipRainSensor: "Automatycznie pomija nawadnianie po wykryciu deszczu. Obsługuje czujniki cyfrowe i analogowe.",
    tipPump: "Przypisuje pompę do tego zaworu, która będzie automatycznie włączana razem z nim.",
    tipMaxRunTime: "Maksymalny czas pracy w minutach. Zabezpieczenie przed przypadkową pracą ciągłą.",
    tipEnabled: "Jeśli wyłączone, ten kanał jest pomijany w harmonogramach i minutniku. Sterowanie ręczne pozostaje możliwe.",
    tipTimerDuration: "Czas w minutach nawadniania każdego wybranego obwodu po kolei.",
    tipTimerScheduled: "Jeśli włączone, minutnik uruchamia się automatycznie o ustawionej godzinie.",
    tipHostname: "Nazwa ESP32 w sieci (mDNS). Dostępny pod adresem http://hostname.local",
    tipNtp: "Serwer czasu do automatycznej synchronizacji czasu.",
    tipTimezone: "Strefa czasowa w formacie POSIX do prawidłowego obliczania czasu.",
    tipWeatherService: "Wybór dostawcy danych pogodowych.",
    tipMqtt: "Broker MQTT do integracji z systemami inteligentnego domu, np. Home Assistant.",
    tipMqttHA: "Automatyczne wykrywanie przez Home Assistant za pośrednictwem MQTT Discovery.",
    tipRelayPin: "Pin GPIO dla modułu przekaźnika. Musi to być pin wyjściowy. Pozostaw puste lub -1, aby wyłączyć.",
    tipButtonPin: "Pin GPIO dla fizycznego przycisku. Piny wejściowe (34-39) wymagają zewnętrznego rezystora.",
    tipLedPin: "Pin GPIO dla diody LED stanu. Miga podczas automatycznego nawadniania, świeci stale przy ręcznym.",
    pumpAssigned: "przez",
    stopValvesOnPumpStop: "Zamknij zawory po wyłączeniu pompy",
    stopValvesTip: "Jeśli aktywne, wszystkie zawory zostaną zamknięte, gdy powiązana pompa zostanie wyłączona ręcznie.",
    startPumpOnValveStart: "Włącz pompę wraz z zaworami",
    startPumpTip: "Jeśli aktywne, przypisana pompa zostanie włączona automatycznie po otwarciu zaworu.",
    timing: "Czasy i opóźnienia",
    pumpsAutoSwitched: "Pompy przełączane automatycznie",
    emergencyActivated: "ZATRZYMANIE AWARYJNE Aktywowane",
    emergencyReleased: "ZATRZYMANIE AWARYJNE Odblokowane",
    actions: "Akcje",
    originManual: "Ręcznie",
    originTimer: "Minutnik",
    originTimetable: "Harmonogram",
    originWeb: "Web UI",
    originButton: "Przycisk fizyczny",
    originMqtt: "MQTT",
    scheduleAction: "Zaplanuj",
    pleaseSelectChannel: "Wybierz co najmniej jeden kanał.",
    pleaseSelectTime: "Wybierz godzinę.",
    appTitle: "System nawadniania ogrodu",
    emergencyBannerText: "ZATRZYMANIE AWARYJNE AKTYWNE! Wszystkie zawory i pompy są wyłączone.",
    total: "Łącznie",
    step: "Krok",
    end: "Koniec",
    activeSince: "Aktywny od",
    today: "Dzisiaj",
    tomorrow: "Jutro",
    day: "Dzień",
    toggleAll: "Przełącz wszystkie",
    noCircuits: "Brak obwodów",
    logSubtitle: "Zdarzenia nawadniania ({count} zdarzeń)",
    clearLog: "Wyczyść historię",
    clearLogConfirmTitle: "Wyczyść historię",
    clearLogConfirmText: "Czy na pewno chcesz wyczyścić całą historię nawadniania? Tej operacji nie można cofnąć.",
    tipSchedule: "Harmonogram uruchamia się automatycznie w wybrane dni o określonej godzinie.",
    emergencyAct: "Awaryjne (Wł.)",
    emergencyRel: "Awaryjne (Wył.)",
    scheduled: "Zaplanowane",
    timerScheduledText: "Minutnik zaplanowany",
    addSchedule: "Dodaj nowy harmonogram",
    deleteSchedule: "Usuń harmonogram",
    scheduleTitle: "Harmonogram",
    days: "Dni",
    everyDay: "codziennie",
    daily: "Codziennie",
    weekdays: "Pn-Pt",
    weekend: "Sob-Nd",
    noDays: "Brak dni",
    channelDelay: "Przerwa między strefami (sek)",
    tipChannelDelay: "Czas w sekundach, przez który system wstrzymuje pracę między dwoma strefami.",
    seasonalAdjust: "Korekta sezonowa (%)",
    tipSeasonalAdjust: "Procentowy mnożnik czasu trwania wszystkich stref (domyślnie 100%).",
    pumpLeadTime: "Wyprzedzenie pompy (sek)",
    tipPumpLeadTime: "Pompa uruchamia się X sekund przed otwarciem zaworu, aby wytworzyć ciśnienie.",
    pumpLagTime: "Opóźnienie wyłączenia pompy (sek)",
    tipPumpLagTime: "Pompa pracuje jeszcze przez X sekund po zamknięciu zaworu.",
    waterRestrictionsTitle: "Okresy zastrzeżone",
    waterRestrictionEnable: "Włącz ograniczenia w przypadku niedoboru wody",
    waterRestrictionBehavior: "Zachowanie podczas aktywnego nawadniania",
    tipWaterRestriction: "Blokuje automatyczne nawadnianie w najgorętszych godzinach dnia, aby uniknąć parowania i poparzeń roślin.",
    waterRestrictionAbort: "Natychmiast przerwij aktywne cykle",
    waterRestrictionFinish: "Pozwól dokończyć aktywne cykle",
    waterRestrictionStartHour: "Początek okresu zastrzeżonego",
    waterRestrictionEndHour: "Koniec okresu zastrzeżonego",
    waterRestrictionTempThreshold: "Wartość progowa temperatury (°C)",
    waterRestrictionTempSource: "Źródło temperatury",
    waterRestrictionWarnManual: "Ostrzeżenie przy podlewaniu ręcznym",
    tipWaterRestrictionWarnManual: "Wyświetla ostrzeżenie z potwierdzeniem przy próbie ręcznego nawadniania w trakcie aktywnych godzin ograniczeń.",
    waterRestrictionWarnTitle: "Ograniczenie wody aktywne!",
    waterRestrictionWarnManualMsg: "Obecnie obowiązuje ograniczenie zużycia wody (przekroczone limity temperatury lub czasu). Czy mimo to chcesz rozpocząć podlewanie ręcznie?",
    startAnyway: "Uruchom mimo to",
    tempSourceAuto: "Automatycznie (Czujnik z rezerwą pogodową)",
    tempSourceWeather: "Usługa pogodowa",
    tempSourceSensor: "Lokalny czujnik",
    serialTimestamps: "Znaczniki czasu",
    serialAutoscroll: "Automatyczne przewijanie",
    serialExport: "Eksportuj dane",
    serialClear: "Wyczyść konsolę",
    serialBack: "Wstecz",
    serialConnecting: "Łączenie z konsolą...",
    serialConnected: "Konsola szeregowa połączona",
    serialDisconnected: "Konsola rozłączona",
    serialOpenNewTab: "Otwórz w nowej karcie",
    weatherEnabled: "Pogoda włączona",
    tipWeatherEnabled: "Pobiera dane pogodowe, wyświetla je na pulpicie i wykorzystuje w logice nawadniania.",
    weatherShowForecast: "Pokaż prognozę pogody",
    tipWeatherShowForecast: "Wyświetla kafelek z temperaturą, prawdopodobieństwem deszczu i ikoną pogody na pulpicie.",
    weatherForecast: "Aktualna pogoda i prognoza",
    rainRisk: "Prawdopodobieństwo deszczu",
    weatherModel: "Model pogodowy",
    tipWeatherModel: "Specyficzny model prognozy dla Open-Meteo. 'Auto' automatycznie wybiera najlepiej dopasowany model.",
    precipitationProbabilityForecast: "Próg prawdopodobieństwa deszczu (%)",
    tipPrecipitationProbabilityForecast: "Pomija nawadnianie tylko wtedy, gdy prognozowane prawdopodobieństwo deszczu przekracza ten próg.",
    considerForecastProbability: "Uwzględnij prawdopodobieństwo deszczu",
    tipForecastProbability: "Pomija nawadnianie tylko wtedy, gdy prognozowane prawdopodobieństwo opadów również przekracza próg.",
    sunsetTime: "Zachód słońca",
    source: "Źródło",
    sensor: "Czujnik",
    selectFile: "Wybierz plik...",
    w_clear: "Czyste niebo",
    w_partly_cloudy: "Częściowe zachmurzenie",
    w_cloudy: "Pochmurno",
    w_fog: "Mgła",
    w_drizzle: "Mżawka",
    w_rain: "Deszcz",
    w_snow: "Śnieg",
    w_rain_showers: "Przelotne opady",
    w_thunderstorm: "Burza z piorunami",
    builtBy: "Stworzone przez",
    creditsLicense: "Licencja GPLv3 · Open Source",
    creditsViewSource: "Zobacz kod na GitHubie",
    soilMin: "Wartość sucha (Min)",
    soilMax: "Wartość wilgotna (Maks)",
    tipSoilMin: "Zmierzona wartość analogowa w całkowicie suchej glebie (np. w powietrzu). Wyższe wartości oznaczają większą suchość.",
    tipSoilMax: "Zmierzona wartość analogowa w bardzo wilgotnej glebie (np. w szklance wody). Niższe wartości oznaczają większą wilgotność.",
    tipPowerPin: "Opcjonalny pin GPIO do zasilania czujnika. Może pozostać pusty (-1), jeśli czujnik jest zasilany stale. Włączany tylko podczas pomiaru, aby zapobiec korozji.",
    offset: "Przesunięcie (Offset)",
    tempOffset: "Przesunięcie temperatury (°C)",
    humOffset: "Przesunięcie wilgotności (%)",
    pressOffset: "Przesunięcie ciśnienia (hPa)",
    soilOffset: "Przesunięcie wilgotności gleby (%)",
    rainOffset: "Przesunięcie opadów (%)",
    tipOffset: "Wartość korekcyjna dodawana lub odejmowana od odczytów pomiarowych (np. 1.5 lub -2.0).",
    calibrate: "Kalibruj",
    calibTitle: "Kalibracja czujnika wilgotności",
    calibRawValue: "Bieżąca wartość surowa ADC",
    calibMinWet: "Mokro (100% wody)",
    calibMaxDry: "Sucho (0% powietrza)",
    calibMoisturePreview: "Obliczona wilgotność",
    calibReset: "Zresetuj wartości",
    calibApplyWet: "Ustaw jako mokro",
    calibApplyDry: "Ustaw jako sucho",
    calibApplyBoth: "Zapisz kalibrację",
    calibInstructions: "Instrukcja kalibracji:",
    calibStep1: "Trzymaj suchy czujnik w powietrzu -> poczekaj na ustabilizowanie odczytu -> 'Ustaw bieżącą wartość jako suchą'.",
    calibStep2: "Zanurz czujnik w szklance wody -> 'Ustaw bieżącą wartość jako mokrą'.",
    calibStep3: "Kliknij 'Zapisz kalibrację', aby zapisać dane bezpośrednio w ESP32.",
    calibAppliedSuccess: "Wartości kalibracji pomyślnie zapisane!",
    calibInvalidPin: "Wybierz najpierw prawidłowy pin danych GPIO dla czujnika.",
    powerConstant: "Stałe zasilanie (brak pinu zasilania)",
    powerNotUsed: "Zasilanie: niepodłączone",
    setupNewWifi: "Skonfiguruj nowe Wi-Fi...",
    autoRebootEnabled: "Włącz codzienny restart",
    autoRebootHour: "Godzina restartu",
    tipAutoReboot: "Uruchamia ponownie ESP32 codziennie o określonej godzinie, aby zapobiec fragmentacji pamięci.",
    buttonLock: "Blokada przycisków fizycznych",
    tipButtonLock: "Całkowicie blokuje sterowanie ręczne przyciskami fizycznymi. W trybie zatrzymania awaryjnego przytrzymanie przez 3 s nadal odblokowuje system.",
    statusLedEnabled: "Włącz diodę stanu",
    tipStatusLedEnabled: "Włącza diodę LED stanu systemu (OTA, Wi-Fi, zatrzymanie awaryjne, nawadnianie, puls).",
    statusLedPin: "Pin diody LED stanu (GPIO)",
    maxLogEntries: "Maksymalna liczba wpisów w dzienniku",
    tipMaxLogEntries: "Maksymalna liczba wpisów w dzienniku do wyświetlenia/przechowywania (1-60).",
    appName: "Nazwa aplikacji",
    backupWarningTitle: "Przywracanie ustawień fabrycznych",
    backupWarningText: "Uwaga: spowoduje to bezpowrotne usunięcie wszystkich ustawień. Czy chcesz pobrać kopię zapasową przed zresetowaniem?",
    downloadBackup: "Pobierz kopię zapasową",
    proceedReset: "Zresetuj",
    activeLevel: "Poziom aktywny",
    tipActiveLevel: "Określa poziom aktywny dla deszczu: Active-Low (0V przy deszczu) lub Active-High (3.3V przy deszczu).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Temp. i wilgotność powietrza (BME280 również ciśnienie).\\nSOIL_ANALOG/CAPACITIVE: Wilgotność gleby.\\nDS18B20: Temp. gleby.\\nRAIN_ANALOG/DIGITAL: Bezpośrednie opady deszczu.",
    tipDataPin: "Pin GPIO ESP32, do którego podłączona jest linia danych czujnika.",
    tipI2cAddress: "Adres I²C czujnika (np. 0x76 lub 0x44). Jeśli pusty (-1), używana jest wartość domyślna.",
    rainSensorThreshold: "Próg czujnika deszczu (%)",
    unknown: "Nieznany",
    inactive: "Nieaktywny",
    scanning: "Wyszukiwanie sieci...",
    noNetworks: "Nie znaleziono sieci",
    scanFailed: "Błąd wyszukiwania",
    pinmapLoadError: "Błąd ładowania mapy pinów",
    rr_POWERON_RESET: "Włączenie zasilania / Zimny start",
    rr_SW_RESET: "Restart programowy",
    rr_OWDT_RESET: "Reset Watchdog",
    rr_DEEPSLEEP_RESET: "Wybudzenie z głębokiego uśpienia",
    rr_SDIO_RESET: "Reset SDIO",
    rr_TG0WDT_SYS_RESET: "Reset systemu Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Reset systemu Timer Group 1",
    rr_RTCWDT_SYS_RESET: "Reset systemu RTC Watchdog",
    rr_INTRUSION_RESET: "Reset naruszenia bezpieczeństwa",
    rr_TGWDT_CPU_RESET: "Reset procesora Timer Group Watchdog",
    rr_SW_CPU_RESET: "Programowy reset procesora",
    rr_RTCWDT_CPU_RESET: "Reset procesora RTC",
    rr_RTCWDT_BROWN_OUT_RESET: "Spadek napięcia RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "Reset RTC",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sekcja",
    diffParam: "Parametr",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Przepływ",
    flowSensorLong: "Czujnik przepływu i licznik",
    flowRate: "Natężenie przepływu",
    todayVolume: "Dzisiaj",
    sessionVolume: "Bieżące podlewanie",
    totalVolume: "Łączna objętość",
    pulsesPerLiter: "Impulsy / litr (Współczynnik K)",
    tipPulsesPerLiter: "Wartość kalibracyjna przepływomierza w impulsach na litr (np. 450 dla YF-S201).",
    minFlowThreshold: "Min. próg przepływu (L/min)",
    tipMinFlowThreshold: "Minimalny przepływ wymagany do zarejestrowania ruchu wody.",
    leakProtection: "Ochrona przed wyciekiem i pęknięciem rury",
    tipLeakProtection: "Wyzwala zatrzymanie awaryjne w przypadku wykrycia przepływu bez otwartych zaworów (pęknięta rura lub wyciek).",
    leakNoDemandTimeout: "Czas wycieku bez zaworów (sek.)",
    tipLeakNoDemandTimeout: "Czas w sekundach tolerowania przepływu bez otwartych zaworów przed wyłączeniem awaryjnym.",
    dryRunProtection: "Ochrona pompy przed suchobiegiem",
    tipDryRunProtection: "Wyzwala zatrzymanie awaryjne, gdy pompa pracuje bez zarejestrowanego przepływu wody (pusty zbiornik).",
    dryRunTimeout: "Czas suchobiegu pompy (sek.)",
    tipDryRunTimeout: "Czas w sekundach bez przepływu wody przy pracującej pompie do wyłączenia ochronnego.",
    resetFlow: "Resetuj liczniki",
    resetFlowToday: "Resetuj dzisiaj",
    resetFlowTotal: "Resetuj łącznie",
    resetFlowTodayConfirm: "Czy chcesz zresetować zarejestrowaną dzisiaj objętość wody do 0?",
    resetFlowTotalConfirm: "Czy chcesz zresetować całkowitą zarejestrowaną objętość wody do 0?",
    leakAlertUnintended: "WYKRYTO WYCIEK: Przepływ bez otwartych zaworów!",
    leakAlertDryRun: "SUCHOBIEG: Pompa aktywna bez przepływu wody!",
    enableFlowLogic: "Włącz logikę przepływu",
    tipEnableFlowLogic: "Gdy włączone, stosowana jest poniższa logika czujnika przepływu.",
    synchronousWatering: "Nawadnianie synchroniczne (tryb równoległy)",
    tipSynchronousWatering: "Gdy włączone, wszystkie wybrane strefy otwierają się jednocześnie i wyłączają indywidualnie po swoim czasie. Gdy wyłączone, strefy działają sekwencyjnie.",
    shtHeater: "Podgrzewacz czujnika (usuwanie kondensacji)",
    tipShtHeater: "Aktywuje wewnętrzny podgrzewacz SHT3x/4x (SHT30/31/35, SHT40/41/45), aby odparować wilgoć lub skroploną wodę z membrany czujnika.",
    heatNow: "Podgrzej teraz",
    heating: "Podgrzewanie...",
    cooling: "Chłodzenie...",
    heaterDuration: "Czas podgrzewania",
    tipHeaterDuration: "Czas trwania podgrzewania w sekundach (zalecane: 5-20s).",
    heaterAuto: "Automatyczne odparowywanie",
    tipHeaterAuto: "Automatycznie włącza podgrzewanie według harmonogramu lub przy wysokiej wilgotności.",
    heaterMode: "Tryb wyzwalania",
    tipHeaterMode: "Wybierz, czy podgrzewanie ma działać według harmonogramu, progu wilgotności czy obu.",
    heaterModeSchedule: "Harmonogram (stała godzina)",
    heaterModeThreshold: "Próg wilgotności (> X%)",
    heaterModeBoth: "Oba (harmonogram i próg)",
    heaterTime: "Godzina podgrzewania",
    tipHeaterTime: "Godzina (GG:MM), o której w nocy uruchamiane jest podgrzewanie w celu usunięcia wilgoci.",
    heaterThreshold: "Próg wilgotności (%)",
    tipHeaterThreshold: "Wyzwalaj podgrzewanie, gdy wilgotność względna osiągnie lub przekroczy tę wartość.",
    heaterCooldown: "Czas blokady / Cooldown (min)",
    tipHeaterCooldown: "Minimalna przerwa między dwoma automatycznymi cyklami podgrzewania.",
    heaterStarted: "Podgrzewacz czujnika włączony",
    heaterFailed: "Nie udało się włączyć podgrzewacza",
    heaterSensorOffline: "Czujnik nie został znaleziony lub jest offline",
    heaterCompleted: "Podgrzewanie zakończone, czujnik stygnie",
  },
  // MARK: portuguese
  pt: {
    dashboard: "Painel",
    timer: "Temporizador",
    schedule: "Agendamento",
    settings: "Configurações",
    system: "Sistema",
    emergency: "PARADA DE EMERGÊNCIA",
    emergencyRelease: "Liberar emergência",
    temperature: "Temperatura",
    humidity: "Umidade",
    soilMoisture: "Umidade do solo",
    rainPast: "Precipitação",
    rainForecast: "Previsão",
    channels: "Canais",
    sensors: "Sensores",
    network: "Rede",
    weather: "Clima",
    logic: "Lógica",
    automation: "Automação",
    mqtt: "MQTT",
    on: "LIGADO",
    off: "DESLIGADO",
    save: "Salvar",
    cancel: "Cancelar",
    close: "Fechar",
    pinmap: "Mapa de pinos",
    pinMapTitle: "Mapa de pinos GPIO ESP32-WROOM",
    pinMapType: "Tipo",
    pinMapStatus: "Status / Atribuição",
    pinMapUnused: "Nenhum pino atribuído",
    start: "Iniciar",
    stop: "Parar",
    duration: "Duração",
    min: "min",
    enabled: "Ativado",
    disabled: "Desativado",
    name: "Nome",
    type: "Tipo",
    valve: "Válvula",
    pump: "Bomba",
    action: "Ação",
    relayPin: "Pino do relé",
    buttonPin: "Pino do botão",
    ledPin: "Pino do LED",
    maxRunTime: "Tempo máx. de funcionamento (minutos)",
    pumpAssignment: "Atribuição da bomba",
    none: "Nenhum",
    addChannel: "Adicionar canal",
    removeChannel: "Remover canal",
    saved: "Salvo!",
    channelLabel: "Canal",
    sensorLabel: "Sensor",
    maxNineChannels: "Máximo de 9 canais possíveis",
    maxSixSensors: "Máximo de 6 sensores possíveis",
    minOneChannel: "Pelo menos um canal é necessário",
    tipSensorEnabled: "Ativar ou desativar este sensor",
    reloadTitleUpdate: "Recarregar para atualizar os títulos",
    espTime: "Hora do ESP",
    error: "Erro",
    timerSettings: "Configurações do temporizador",
    scheduleTime: "Hora de início",
    selectChannels: "Selecionar canais",
    startNow: "Iniciar agora",
    stopAll: "Parar tudo",
    monday: "Segunda-feira",
    tuesday: "Terça-feira",
    wednesday: "Quarta-feira",
    thursday: "Quinta-feira",
    friday: "Sexta-feira",
    saturday: "Sábado",
    sunday: "Domingo",
    mon: "Segunda-feira",
    tue: "Terça-feira",
    wed: "Quarta-feira",
    thu: "Quinta-feira",
    fri: "Sexta-feira",
    sat: "Sábado",
    sun: "Domingo",
    active: "Ativo",
    time: "Hora",
    edit: "Editar",
    moveUp: "Mover para cima",
    moveDown: "Mover para baixo",
    deleteEntry: "Excluir",
    hostname: "Nome do host",
    ntpServer: "Servidor NTP",
    timezone: "Fuso horário",
    offlineMode: "Modo offline",
    tipOfflineMode: "Desativa tentativas de conexão Wi-Fi na inicialização e mantém o AP permanentemente ativo para controle local.",
    syncTime: "Sincronizar hora do sistema",
    syncTimeBtn: "Sincronizar agora",
    syncTimeTip: "Sincroniza o relógio do ESP32 com a hora do seu navegador ou servidor NTP.",
    timeSyncedNtp: "Hora sincronizada com sucesso com o servidor NTP!",
    timeSyncedManual: "Hora sincronizada com sucesso com o navegador!",
    ssid: "SSID",
    password: "Senha",
    connect: "Conectar",
    scanNetworks: "Procurar redes",
    weatherService: "Serviço de clima",
    lastWeatherUpdate: "Última atualização",
    windSpeed: "Velocidade do vento",
    soilMoistureSim: "Umidade do solo (sim.)",
    soilTempSim: "Temp. do solo (sim.)",
    apiKey: "Chave de API",
    latitude: "Latitude",
    longitude: "Longitude",
    apPassword: "Senha do AP",
    durationPast: "Chuva recente (horas)",
    durationForecast: "Previsão de chuva (horas)",
    autoMode: "Modo automático",
    considerRain: "Considerar chuva",
    considerForecast: "Considerar previsão",
    precipitationThreshold: "Limite de precipitação (mm)",
    forecastThreshold: "Limite de previsão (mm)",
    considerSunset: "Considerar pôr do sol",
    mqttEnabled: "MQTT ativado",
    mqttServer: "Broker",
    mqttPort: "Porta",
    mqttUser: "Usuário",
    mqttPassword: "Senha",
    mqttTopic: "Prefixo do tópico",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Conectado",
    mqttDisconnected: "Desconectado",
    notConnected: "Não conectado",
    restart: "Reiniciar",
    reset: "Redefinição de fábrica",
    downloadConfig: "Baixar configuração",
    uploadConfig: "Carregar configuração",
    resetConfirm: "Deseja realmente redefinir todas as configurações?",
    restartConfirm: "Reiniciar o ESP32?",
    confirm: "Confirmar",
    version: "Versão",
    ip: "Endereço IP",
    gateway: "Gateway",
    subnet: "Máscara de sub-rede",
    macAddr: "Endereço MAC",
    chipModel: "Modelo do chip",
    uptime: "Tempo de atividade",
    freeHeap: "Memória livre (Heap)",
    minFreeHeap: "RAM livre mín.",
    flashSize: "Tamanho da Flash",
    cpuTemp: "Temperatura da CPU",
    maxAllocHeap: "Maior bloco livre",
    flashSpeed: "Velocidade da Flash",
    flashMode: "Modo da Flash",
    resetReasonLabel: "Causa do último reinício",
    rr_poweron: "Ligação inicial (Power-on)",
    rr_ext: "Pino de reset externo",
    rr_sw: "Reinicio por software",
    rr_panic: "Pânico de kernel / Exceção",
    rr_wdt: "Reset por Watchdog",
    rr_deepsleep: "Despertar de sono profundo",
    rr_brownout: "Queda de tensão (Brownout)",
    rr_unknown: "Desconhecido",
    cpuFreq: "Frequência da CPU",
    filesystem: "Sistema de arquivos",
    sensorType: "Tipo de sensor",
    dataPin: "Pino de dados",
    powerPin: "Pino de alimentação",
    i2cAddress: "Endereço I2C",
    addSensor: "Adicionar sensor",
    removeSensor: "Remover sensor",
    available: "Disponível",
    unavailable: "Indisponível",
    rebootRecommended: "Reinicio recomendado",
    emergencyActive: "PARADA DE EMERGÊNCIA ATIVA",
    wateringActive: "Rega ativa",
    noSensors: "Nenhum sensor configurado",
    refreshWeather: "Atualizar clima",
    webserial: "WebSerial",
    pinWarning: "Aviso de pino",
    pinInUse: "Pino já em uso",
    wifiConnected: "Conectado",
    signal: "Sinal",
    wifi: "Wi-Fi",
    log: "Histórico",
    noLogEntries: "Nenhum evento de rega registrado até o momento.",
    logChannel: "Canal",
    logStart: "Início",
    logEnd: "Fim",
    logDuration: "Duração",
    logOrigin: "Origem",
    logDate: "Data",
    timerDuration: "Duração do temporizador (minutos)",
    timerScheduled: "Início agendado",
    soilMoistureMode: "Considerar umidade do solo",
    soilMoistureThreshold: "Limite de umidade do solo (%)",
    frostProtection: "Proteção contra congelamento",
    frostTemperature: "Temperatura de congelamento (°C)",
    frostValveProtection: "Proteção de válvulas contra geada (abrir válvulas sem bomba)",
    rainSensor: "Sensor de chuva",
    rainSensorPin: "Pino GPIO do sensor de chuva",
    rainSensorActiveHigh: "Sensor de chuva Active-High",
    useRainSensor: "Usar sensor de chuva",
    nextSchedule: "Próximo agendamento",
    noSchedule: "Nenhum agendamento ativo",
    recentActivity: "Atividade recente",
    noWeatherData: "Sem dados",
    customTz: "Fuso horário personalizado (POSIX)",
    selectSensor: "Selecionar sensor",
    noSensorAvailable: "Nenhum sensor disponível",
    soilSensorSelect: "Sensor de solo",
    tipSensor: "Selecione o sensor para medir este canal",
    tipAction: "Ação",
    tipChannelType: "Tipo de canal (bomba ou válvula)",
    rainMin: "Chuva mín.",
    rainMax: "Chuva máx.",
    tipRainMin: "Precipitação mínima para atrasar a rega",
    tipRainMax: "Quantidade de chuva para cancelar a rega completamente",
    resetAllSchedules: "Redefinir agendamentos",
    resetSchedulesConfirmTitle: "Redefinir agendamentos",
    resetSchedulesConfirmText: "Deseja realmente excluir todos os agendamentos? Isso redefinirá todos os horários e dias da semana.",
    tipStopValves: "Se ativado: desligar manualmente uma bomba fechará automaticamente todas as válvulas que a utilizam.",
    tipAutoMode: "Quando ativado, os agendamentos serão ignorados sob certas condições (chuva, geada, umidade do solo).",
    tipRain: "Ignora a rega se a precipitação medida exceder o limite.",
    tipForecast: "Ignora a rega se a precipitação prevista exceder o limite.",
    tipSunset: "Inicia a rega somente após o pôr do sol para minimizar a evaporação.",
    tipSoilMoisture: "Ignora a rega se a umidade do solo medida exceder o limite. Requer sensor calibrado.",
    tipFrost: "Evita regar em temperaturas abaixo do limite para prevenir danos por congelamento.",
    tipFrostValve: "Abre as válvulas sem ligar a bomba durante a geada para evitar congelamento dos canos.",
    tipRainSensor: "Ignora a rega automaticamente quando chuva é detectada. Suporta sensores digitais e analógicos.",
    tipPump: "Atribui uma bomba a esta válvula que será ligada e desligada automaticamente em conjunto.",
    tipMaxRunTime: "Tempo máximo de funcionamento em minutos. Recurso de segurança contra operação contínua acidental.",
    tipEnabled: "Quando desativado, este canal é ignorado em agendamentos e temporizador. Controle manual permanece disponível.",
    tipTimerDuration: "Duração em minutos que cada circuito selecionado será regado em sequência.",
    tipTimerScheduled: "Quando ativado, o temporizador inicia automaticamente na hora definida.",
    tipHostname: "Nome do ESP32 na rede (mDNS). Acessível em http://hostname.local",
    tipNtp: "Servidor de tempo para sincronização automática de horário.",
    tipTimezone: "Fuso horário no formato POSIX para cálculo correto do horário local.",
    tipWeatherService: "Escolha o seu provedor de dados meteorológicos.",
    tipMqtt: "Broker MQTT para integração com sistemas de automação residencial como o Home Assistant.",
    tipMqttHA: "Detecção automática pelo Home Assistant via MQTT Discovery.",
    tipRelayPin: "Pino GPIO para o módulo de relé. Deve ser um pino de saída. Deixe vazio ou -1 para desativar.",
    tipButtonPin: "Pino GPIO para o botão físico. Pinos somente de entrada (34-39) requerem resistor externo.",
    tipLedPin: "Pino GPIO para o LED de status. Pisca durante rega automática, fixo na manual.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Fechar válvulas ao parar a bomba",
    stopValvesTip: "Se ativo, todas as válvulas serão fechadas quando a bomba associada for desligada manualmente.",
    startPumpOnValveStart: "Ligar bomba junto com válvulas",
    startPumpTip: "Se ativo, a bomba atribuída será ligada automaticamente quando uma válvula for aberta.",
    timing: "Temporização e atrasos",
    pumpsAutoSwitched: "Bombas são acionadas automaticamente",
    emergencyActivated: "PARADA DE EMERGÊNCIA Ativada",
    emergencyReleased: "PARADA DE EMERGÊNCIA Liberada",
    actions: "Ações",
    originManual: "Manual",
    originTimer: "Temporizador",
    originTimetable: "Cronograma",
    originWeb: "Web UI",
    originButton: "Botão físico",
    originMqtt: "MQTT",
    scheduleAction: "Agendar",
    pleaseSelectChannel: "Por favor, selecione pelo menos um canal.",
    pleaseSelectTime: "Por favor, selecione um horário.",
    appTitle: "Sistema de irrigação de jardim",
    emergencyBannerText: "PARADA DE EMERGÊNCIA ATIVA! Todas as válvulas e bombas estão desligadas.",
    total: "Total",
    step: "Passo",
    end: "Fim",
    activeSince: "Ativo desde",
    today: "Hoje",
    tomorrow: "Amanhã",
    day: "Dia",
    toggleAll: "Alternar todos",
    noCircuits: "Sem circuitos",
    logSubtitle: "Eventos de rega ({count} eventos)",
    clearLog: "Limpar histórico",
    clearLogConfirmTitle: "Limpar histórico",
    clearLogConfirmText: "Tem certeza de que deseja limpar todo o histórico de rega? Esta ação não pode ser desfeita.",
    tipSchedule: "O agendamento inicia automaticamente nos dias ativados no horário especificado.",
    emergencyAct: "Emergência (Ligada)",
    emergencyRel: "Emergência (Desligada)",
    scheduled: "Agendado",
    timerScheduledText: "Temporizador agendado",
    addSchedule: "Adicionar novo agendamento",
    deleteSchedule: "Excluir agendamento",
    scheduleTitle: "Agendamento",
    days: "Dias",
    everyDay: "todos os dias",
    daily: "Diariamente",
    weekdays: "Seg-Sex",
    weekend: "Sáb-Dom",
    noDays: "Nenhum dia",
    channelDelay: "Pausa entre zonas (seg)",
    tipChannelDelay: "Tempo em segundos que o sistema pausa entre duas zonas.",
    seasonalAdjust: "Ajuste sazonal (%)",
    tipSeasonalAdjust: "Multiplicador percentual para a duração de todas as zonas (padrão 100%).",
    pumpLeadTime: "Avanço da bomba (seg)",
    tipPumpLeadTime: "A bomba inicia X segundos antes da abertura da válvula para pressurizar a linha.",
    pumpLagTime: "Atraso de desligamento da bomba (seg)",
    tipPumpLagTime: "A bomba continua funcionando por X segundos após o fechamento da válvula.",
    waterRestrictionsTitle: "Horários de restrição",
    waterRestrictionEnable: "Ativar restrições por escassez de água",
    waterRestrictionBehavior: "Comportamento durante a rega ativa",
    tipWaterRestriction: "Bloqueia a rega automática nas horas mais quentes do dia para evitar evaporação e queimaduras foliares.",
    waterRestrictionAbort: "Cancelar ciclos ativos imediatamente",
    waterRestrictionFinish: "Permitir que os ciclos ativos terminem",
    waterRestrictionStartHour: "Início da restrição",
    waterRestrictionEndHour: "Fim da restrição",
    waterRestrictionTempThreshold: "Limite de temperatura (°C)",
    waterRestrictionTempSource: "Fonte de temperatura",
    waterRestrictionWarnManual: "Aviso na rega manual",
    tipWaterRestrictionWarnManual: "Exibe um aviso de confirmação ao tentar regar manualmente durante os horários de restrição ativos.",
    waterRestrictionWarnTitle: "Restrição de água ativa!",
    waterRestrictionWarnManualMsg: "Atualmente há uma restrição de água ativa (limites de temperatura ou horário ultrapassados). Deseja iniciar a rega manualmente mesmo assim?",
    startAnyway: "Iniciar mesmo assim",
    tempSourceAuto: "Automático (Sensor com fallback meteorológico)",
    tempSourceWeather: "Serviço de clima",
    tempSourceSensor: "Sensor local",
    serialTimestamps: "Carimbos de data/hora",
    serialAutoscroll: "Rolagem automática",
    serialExport: "Exportar saída",
    serialClear: "Limpar saída",
    serialBack: "Voltar",
    serialConnecting: "Conectando ao console...",
    serialConnected: "Console serial conectado",
    serialDisconnected: "Console desconectado",
    serialOpenNewTab: "Abrir em nova aba",
    weatherEnabled: "Clima ativado",
    tipWeatherEnabled: "Consulta dados de clima, exibe no painel e utiliza na lógica de rega.",
    weatherShowForecast: "Mostrar previsão do tempo",
    tipWeatherShowForecast: "Exibe um cartão com temperatura, probabilidade de chuva e ícone no painel.",
    weatherForecast: "Clima atual e previsão",
    rainRisk: "Probabilidade de chuva",
    weatherModel: "Modelo meteorológico",
    tipWeatherModel: "Modelo de previsão para Open-Meteo. 'Auto' escolhe o modelo mais adequado para a localização.",
    precipitationProbabilityForecast: "Limite de probabilidade de chuva (%)",
    tipPrecipitationProbabilityForecast: "Só cancela a rega se a probabilidade de chuva prevista estiver acima deste limite.",
    considerForecastProbability: "Considerar probabilidade de chuva",
    tipForecastProbability: "Só cancela a rega se a probabilidade de chuva prevista também estiver acima do limite.",
    sunsetTime: "Pôr do sol",
    source: "Origem",
    sensor: "Sensor",
    selectFile: "Selecionar arquivo...",
    w_clear: "Céu limpo",
    w_partly_cloudy: "Parcialmente nublado",
    w_cloudy: "Nublado",
    w_fog: "Nevoeiro",
    w_drizzle: "Garoa",
    w_rain: "Chuva",
    w_snow: "Neve",
    w_rain_showers: "Pancadas de chuva",
    w_thunderstorm: "Trovoada",
    builtBy: "Desenvolvido por",
    creditsLicense: "Licença GPLv3 · Código Aberto",
    creditsViewSource: "Ver código no GitHub",
    soilMin: "Valor seco (Mín)",
    soilMax: "Valor úmido (Máx)",
    tipSoilMin: "Valor analógico medido em solo seco (ou no ar). Valores mais altos indicam maior secura.",
    tipSoilMax: "Valor analógico medido em solo saturado (ou copo de água). Valores menores indicam maior umidade.",
    tipPowerPin: "Pino GPIO opcional para alimentar o sensor. Deixe em (-1) se a alimentação for permanente.",
    offset: "Compensação (Offset)",
    tempOffset: "Compensação de temperatura (°C)",
    humOffset: "Compensação de umidade (%)",
    pressOffset: "Compensação de pressão (hPa)",
    soilOffset: "Compensação de umidade do solo (%)",
    rainOffset: "Compensação de chuva (%)",
    tipOffset: "Valor de correção somado ou subtraído às medições (ex.: 1.5 ou -2.0).",
    calibrate: "Calibrar",
    calibTitle: "Calibração do sensor de umidade",
    calibRawValue: "Valor bruto atual do ADC",
    calibMinWet: "Úmido (100% água)",
    calibMaxDry: "Seco (0% ar)",
    calibMoisturePreview: "Umidade calculada",
    calibReset: "Redefinir valores",
    calibApplyWet: "Definir valor úmido",
    calibApplyDry: "Definir valor seco",
    calibApplyBoth: "Salvar calibração",
    calibInstructions: "Guia de calibração:",
    calibStep1: "Mantenha o sensor no ar seco -> aguarde estabilizar -> 'Definir valor atual como seco'.",
    calibStep2: "Mergulhe o sensor em um copo com água -> 'Definir valor atual como úmido'.",
    calibStep3: "Clique em 'Salvar calibração' para gravar as configurações diretamente no ESP32.",
    calibAppliedSuccess: "Valores de calibração salvos com sucesso!",
    calibInvalidPin: "Por favor, selecione primeiro um pino de dados GPIO válido para o sensor.",
    powerConstant: "Alimentação contínua (sem pino de corte)",
    powerNotUsed: "Alimentação: não conectada",
    setupNewWifi: "Configurar novo Wi-Fi...",
    autoRebootEnabled: "Ativar reinicialização diária",
    autoRebootHour: "Hora do reinício",
    tipAutoReboot: "Reinicia o ESP32 diariamente na hora definida (se não houver rega ativa) para evitar fragmentação de memória.",
    buttonLock: "Bloqueio de botões físicos",
    tipButtonLock: "Bloqueia botões físicos contra acionamento acidental. No modo de emergência, pressionar por 3s libera o sistema.",
    statusLedEnabled: "Ativar LED de status",
    tipStatusLedEnabled: "Ativa o LED global para indicar o status do sistema (OTA, Wi-Fi, emergência, rega, pulso).",
    statusLedPin: "Pino do LED de status (GPIO)",
    maxLogEntries: "Máximo de registros de log",
    tipMaxLogEntries: "Número máximo de registros a exibir/armazenar (1-60).",
    appName: "Nome do aplicativo",
    backupWarningTitle: "Redefinição de fábrica",
    backupWarningText: "Aviso: isso apagará todas as configurações permanentemente. Deseja baixar um backup antes de continuar?",
    downloadBackup: "Baixar backup",
    proceedReset: "Redefinir",
    activeLevel: "Nível ativo",
    tipActiveLevel: "Determina a lógica do sinal de chuva: Active-Low (0V com chuva) ou Active-High (3.3V com chuva).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Temp. e umidade do ar.\\nSOIL_ANALOG/CAPACITIVE: Umidade do solo.\\nDS18B20: Temp. do solo.\\nRAIN_ANALOG/DIGITAL: Chuva direta.",
    tipDataPin: "O pino GPIO do ESP32 ao qual a linha de dados do sensor está conectada.",
    tipI2cAddress: "Endereço I2C do sensor (ex.: 0x76 ou 0x44). Deixe vazio (-1) para usar o padrão da biblioteca.",
    rainSensorThreshold: "Limite do sensor de chuva (%)",
    unknown: "Desconhecido",
    inactive: "Inativo",
    scanning: "Procurando redes...",
    noNetworks: "Nenhuma rede encontrada",
    scanFailed: "Falha na verificação",
    pinmapLoadError: "Erro ao carregar mapa de pinos",
    rr_POWERON_RESET: "Ligação / Partida a frio",
    rr_SW_RESET: "Reinicio por software",
    rr_OWDT_RESET: "Reset por Watchdog",
    rr_DEEPSLEEP_RESET: "Despertar de sono profundo",
    rr_SDIO_RESET: "Reset SDIO",
    rr_TG0WDT_SYS_RESET: "Reset do sistema Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Reset do sistema Timer Group 1",
    rr_RTCWDT_SYS_RESET: "Reset do sistema RTC Watchdog",
    rr_INTRUSION_RESET: "Reset por intrusão",
    rr_TGWDT_CPU_RESET: "Reset da CPU Timer Group Watchdog",
    rr_SW_CPU_RESET: "Reset da CPU por software",
    rr_RTCWDT_CPU_RESET: "Reset da CPU RTC",
    rr_RTCWDT_BROWN_OUT_RESET: "Queda de tensão RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "Reset RTC",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Seção",
    diffParam: "Parâmetro",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Fluxómetro",
    flowSensorLong: "Sensor de fluxo e contador",
    flowRate: "Caudal",
    todayVolume: "Hoje",
    sessionVolume: "Rega atual",
    totalVolume: "Volume total",
    pulsesPerLiter: "Pulsos / Litro (Fator K)",
    tipPulsesPerLiter: "Fator de calibração do sensor de caudal em pulsos por litro (ex. 450 para YF-S201).",
    minFlowThreshold: "Limiar de caudal mín. (L/min)",
    tipMinFlowThreshold: "Caudal mínimo necessário para registar fluxo de água.",
    leakProtection: "Proteção contra fugas e rotura de tubos",
    tipLeakProtection: "Aciona paragem de emergência se for detetado caudal de água sem válvulas abertas (rotura ou fuga).",
    leakNoDemandTimeout: "Tempo de fuga sem válvula (seg)",
    tipLeakNoDemandTimeout: "Duração em segundos tolerada com caudal sem válvulas abertas antes do corte de emergência.",
    dryRunProtection: "Proteção contra funcionamento a seco",
    tipDryRunProtection: "Aciona paragem de emergência se uma bomba funcionar sem fluxo de água (cisterna vazia).",
    dryRunTimeout: "Tempo limite de funcionamento a seco (seg)",
    tipDryRunTimeout: "Duração em segundos sem fluxo de água com a bomba a funcionar antes do corte de segurança.",
    resetFlow: "Repor contadores",
    resetFlowToday: "Repor hoje",
    resetFlowTotal: "Repor total",
    resetFlowTodayConfirm: "Deseja repor a 0 o volume de água registado hoje?",
    resetFlowTotalConfirm: "Deseja repor a 0 o volume de água total acumulado?",
    leakAlertUnintended: "FUGA DETETADA: Fluxo sem válvulas abertas!",
    leakAlertDryRun: "FUNCIONAMENTO A SECO: Bomba ativa sem fluxo de água!",
    enableFlowLogic: "Ativar lógica de fluxo",
    tipEnableFlowLogic: "Quando ativado, a seguinte lógica do sensor de fluxo é aplicada.",
    synchronousWatering: "Rega síncrona (modo paralelo)",
    tipSynchronousWatering: "Quando ativado, todas as zonas selecionadas abrem simultaneamente e desligam individualmente. Se desativado, funcionam sequencialmente.",
    shtHeater: "Aquecedor do sensor (descondensação)",
    tipShtHeater: "Ativa o aquecedor interno do SHT3x/4x (SHT30/31/35, SHT40/41/45) para evaporar umidade ou condensação na membrana do sensor.",
    heatNow: "Aquecer agora",
    heating: "Aquecendo...",
    cooling: "Resfriando...",
    heaterDuration: "Duração aquecimento",
    tipHeaterDuration: "Duração do aquecimento em segundos (recomendado: 5-20s).",
    heaterAuto: "Descondensação automática",
    tipHeaterAuto: "Ativa automaticamente o aquecimento de acordo com o horário ou em caso de alta umidade.",
    heaterMode: "Modo de disparo",
    tipHeaterMode: "Escolha se o aquecimento dispara por horário, limite de umidade ou ambos.",
    heaterModeSchedule: "Horário (hora fixa)",
    heaterModeThreshold: "Limite de umidade (> X%)",
    heaterModeBoth: "Ambos (horário e limite)",
    heaterTime: "Hora de aquecimento",
    tipHeaterTime: "Hora (HH:MM) em que o aquecimento começa à noite para eliminar a condensação.",
    heaterThreshold: "Limite de umidade (%)",
    tipHeaterThreshold: "Disparar aquecimento quando a umidade relativa atingir ou exceder este valor.",
    heaterCooldown: "Tempo de espera / Cooldown (min)",
    tipHeaterCooldown: "Pausa mínima entre dois ciclos automáticos para evitar ciclos contínuos.",
    heaterStarted: "Aquecedor do sensor ativado",
    heaterFailed: "Não foi possível ativar o aquecedor",
    heaterSensorOffline: "Sensor não encontrado ou offline",
    heaterCompleted: "Aquecimento concluído, sensor resfriando",
  },
  // MARK: swedish
  sv: {
    dashboard: "Översikt",
    timer: "Timer",
    schedule: "Schema",
    settings: "Inställningar",
    system: "System",
    emergency: "NÖDSTOPP",
    emergencyRelease: "Återställ nödstopp",
    temperature: "Temperatur",
    humidity: "Luftfuktighet",
    soilMoisture: "Markfuktighet",
    rainPast: "Nederbörd",
    rainForecast: "Väderprognos",
    channels: "Kanaler",
    sensors: "Sensorer",
    network: "Nätverk",
    weather: "Väder",
    logic: "Logik",
    automation: "Automation",
    mqtt: "MQTT",
    on: "PÅ",
    off: "AV",
    save: "Spara",
    cancel: "Avbryt",
    close: "Stäng",
    pinmap: "Pin-layout",
    pinMapTitle: "GPIO Pin-karta ESP32-WROOM",
    pinMapType: "Typ",
    pinMapStatus: "Status / Tilldelning",
    pinMapUnused: "Inga pins tilldelade",
    start: "Starta",
    stop: "Stoppa",
    duration: "Varaktighet",
    min: "min",
    enabled: "Aktiverad",
    disabled: "Inaktiverad",
    name: "Namn",
    type: "Typ",
    valve: "Ventil",
    pump: "Pump",
    action: "Åtgärd",
    relayPin: "Relä-pin",
    buttonPin: "Knapp-pin",
    ledPin: "LED-pin",
    maxRunTime: "Max körtid (minuter)",
    pumpAssignment: "Pumptilldelning",
    none: "Ingen",
    addChannel: "Lägg till kanal",
    removeChannel: "Ta bort kanal",
    saved: "Sparat!",
    channelLabel: "Kanal",
    sensorLabel: "Sensor",
    maxNineChannels: "Max 9 kanaler möjligt",
    maxSixSensors: "Max 6 sensorer möjligt",
    minOneChannel: "Minst en kanal krävs",
    tipSensorEnabled: "Aktivera eller inaktivera denna sensor",
    reloadTitleUpdate: "Uppdatera för att uppdatera titlar",
    espTime: "ESP-tid",
    error: "Fel",
    timerSettings: "Timerinställningar",
    scheduleTime: "Starttid",
    selectChannels: "Välj kanaler",
    startNow: "Starta nu",
    stopAll: "Stoppa alla",
    monday: "Måndag",
    tuesday: "Tisdag",
    wednesday: "Onsdag",
    thursday: "Torsdag",
    friday: "Fredag",
    saturday: "Lördag",
    sunday: "Söndag",
    mon: "Måndag",
    tue: "Tisdag",
    wed: "Onsdag",
    thu: "Torsdag",
    fri: "Fredag",
    sat: "Lördag",
    sun: "Söndag",
    active: "Aktiv",
    time: "Tid",
    edit: "Redigera",
    moveUp: "Flytta upp",
    moveDown: "Flytta ner",
    deleteEntry: "Ta bort",
    hostname: "Värdnamn",
    ntpServer: "NTP-server",
    timezone: "Tidszon",
    offlineMode: "Offlineläge",
    tipOfflineMode: "Inaktiverar Wi-Fi-anslutningsförsök vid start och startar AP permanent för lokal kontroll.",
    syncTime: "Synkronisera systemtid",
    syncTimeBtn: "Synkronisera nu",
    syncTimeTip: "Synkroniserar ESP32-klockan med systemtiden i din webbläsare eller NTP-server.",
    timeSyncedNtp: "Tid synkroniserad med NTP-server!",
    timeSyncedManual: "Tid synkroniserad med webbläsare!",
    ssid: "SSID",
    password: "Lösenord",
    connect: "Anslut",
    scanNetworks: "Sök nätverk",
    weatherService: "Vädertjänst",
    lastWeatherUpdate: "Senast uppdaterad",
    windSpeed: "Vindhastighet",
    soilMoistureSim: "Markfuktighet (sim.)",
    soilTempSim: "Marktemperatur (sim.)",
    apiKey: "API-nyckel",
    latitude: "Latitud",
    longitude: "Longitud",
    apPassword: "AP-lösenord",
    durationPast: "Tidigare regn (timmar)",
    durationForecast: "Nederbördsprognos (timmar)",
    autoMode: "Automatiskt läge",
    considerRain: "Ta hänsyn till regn",
    considerForecast: "Ta hänsyn till prognos",
    precipitationThreshold: "Nederbördsgräns (mm)",
    forecastThreshold: "Prognosgräns (mm)",
    considerSunset: "Ta hänsyn till solnedgång",
    mqttEnabled: "MQTT aktiverat",
    mqttServer: "Broker",
    mqttPort: "Port",
    mqttUser: "Användarnamn",
    mqttPassword: "Lösenord",
    mqttTopic: "Ämnesprefix",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Ansluten",
    mqttDisconnected: "Frånkopplad",
    notConnected: "Ej ansluten",
    restart: "Starta om",
    reset: "Fabriksåterställning",
    downloadConfig: "Ladda ner konfiguration",
    uploadConfig: "Ladda upp konfiguration",
    resetConfirm: "Vill du verkligen återställa alla inställningar?",
    restartConfirm: "Starta om ESP32?",
    confirm: "Bekräfta",
    version: "Version",
    ip: "IP-adress",
    gateway: "Gateway",
    subnet: "Subnätmask",
    macAddr: "MAC-adress",
    chipModel: "Chip-modell",
    uptime: "Drifttid",
    freeHeap: "Ledigt minne (Heap)",
    minFreeHeap: "Min ledigt RAM",
    flashSize: "Flash-storlek",
    cpuTemp: "CPU-temperatur",
    maxAllocHeap: "Största lediga block",
    flashSpeed: "Flash-hastighet",
    flashMode: "Flash-läge",
    resetReasonLabel: "Orsak till senaste start",
    rr_poweron: "Uppstart (Power-on)",
    rr_ext: "Extern återställningspin",
    rr_sw: "Mjukvaruåterställning",
    rr_panic: "Kernel-panik / Undantag",
    rr_wdt: "Watchdog-återställning",
    rr_deepsleep: "Vaknat från djupsömn",
    rr_brownout: "Spänningsfall (Brownout)",
    rr_unknown: "Okänd",
    cpuFreq: "CPU-frekvens",
    filesystem: "Filsystem",
    sensorType: "Sensortyp",
    dataPin: "Datapin",
    powerPin: "Strömpin",
    i2cAddress: "I2C-adress",
    addSensor: "Lägg till sensor",
    removeSensor: "Ta bort sensor",
    available: "Tillgänglig",
    unavailable: "Otillgänglig",
    rebootRecommended: "Omstart rekommenderas",
    emergencyActive: "NÖDSTOPP AKTIVT",
    wateringActive: "Vattning aktiv",
    noSensors: "Inga sensorer konfigurerade",
    refreshWeather: "Uppdatera väder",
    webserial: "WebSerial",
    pinWarning: "Pin-varning",
    pinInUse: "Pin används redan",
    wifiConnected: "Ansluten",
    signal: "Signal",
    wifi: "Wi-Fi",
    log: "Historik",
    noLogEntries: "Inga bevattningshändelser har registrerats än.",
    logChannel: "Kanal",
    logStart: "Start",
    logEnd: "Slut",
    logDuration: "Varaktighet",
    logOrigin: "Källa",
    logDate: "Datum",
    timerDuration: "Timer-varaktighet (minuter)",
    timerScheduled: "Schemalagd start",
    soilMoistureMode: "Ta hänsyn till markfuktighet",
    soilMoistureThreshold: "Tröskelvärde markfuktighet (%)",
    frostProtection: "Frostskydd",
    frostTemperature: "Frosttemperatur (°C)",
    frostValveProtection: "Ventilfrostskydd (öppna ventiler utan pump)",
    rainSensor: "Regnsensor",
    rainSensorPin: "Regnsensor GPIO-pin",
    rainSensorActiveHigh: "Regnsensor Active-High",
    useRainSensor: "Använd regnsensor",
    nextSchedule: "Nästa schema",
    noSchedule: "Inget schema aktivt",
    recentActivity: "Senaste aktivitet",
    noWeatherData: "Inga data",
    customTz: "Anpassad tidszon (POSIX)",
    selectSensor: "Välj sensor",
    noSensorAvailable: "Ingen sensor tillgänglig",
    soilSensorSelect: "Jordsensor",
    tipSensor: "Välj sensor för att mäta denna kanal",
    tipAction: "Åtgärd",
    tipChannelType: "Kanaltyp (pump eller ventil)",
    rainMin: "Min. regn",
    rainMax: "Max. regn",
    tipRainMin: "Minsta regnmängd för fördröjning",
    tipRainMax: "Regnmängd för att helt hoppa över vattning",
    resetAllSchedules: "Återställ alla scheman",
    resetSchedulesConfirmTitle: "Återställ scheman",
    resetSchedulesConfirmText: "Är du säker på att du vill ta bort alla scheman? Detta återställer alla tider och veckodagar.",
    tipStopValves: "Om aktiverad: Manuell avstängning av en pump stänger automatiskt alla ventiler som använder den.",
    tipAutoMode: "När aktiverad hoppas scheman över under vissa förhållanden (regn, frost, markfuktighet).",
    tipRain: "Hoppar över vattning om uppmätt nederbörd överstiger tröskeln.",
    tipForecast: "Hoppar över vattning om prognostiserad nederbörd överstiger tröskeln.",
    tipSunset: "Starta vattning först efter solnedgången för att minimera avdunstning.",
    tipSoilMoisture: "Hoppar över vattning om markfuktigheten överstiger tröskeln. Kräver kalibrerad sensor.",
    tipFrost: "Förhindrar vattning vid temperaturer under tröskeln för att undvika frostskador.",
    tipFrostValve: "Öppnar ventiler utan pump vid frost för att förhindra att rören fryser.",
    tipRainSensor: "Hoppar automatiskt över vattning vid upptäckt regn. Stöder digitala och analoga sensorer.",
    tipPump: "Tilldelar en pump till denna ventil som automatiskt slås på och av tillsammans.",
    tipMaxRunTime: "Maximal körtid i minuter. Säkerhetsfunktion mot oavsiktlig kontinuerlig drift.",
    tipEnabled: "När inaktiverad hoppas denna kanal över i scheman och timer. Manuell styrning förblir möjlig.",
    tipTimerDuration: "Varaktighet i minuter som varje vald krets kommer att vattnas sekventiellt.",
    tipTimerScheduled: "När aktiverad startar timern automatiskt vid den inställda tiden.",
    tipHostname: "ESP32-namn i nätverket (mDNS). Nås via http://hostname.local",
    tipNtp: "Tidsserver för automatisk tidssynkronisering.",
    tipTimezone: "Tidszon i POSIX-format för korrekt tidsberäkning.",
    tipWeatherService: "Välj leverantör av väderdata.",
    tipMqtt: "MQTT-mäklare för integration i hemautomationssystem som Home Assistant.",
    tipMqttHA: "Automatisk identifiering av Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO-pin för relämodul. Måste vara en utgångspin. Lämna tomt eller -1 för att inaktivera.",
    tipButtonPin: "GPIO-pin för fysisk knapp. Endast insignal-pins (34-39) kräver externt motstånd.",
    tipLedPin: "GPIO-pin för status-LED. Blinkar under automatisk vattning, fast vid manuell.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Stäng ventiler vid pumpstopp",
    stopValvesTip: "Om aktiv stängs alla ventiler när tillhörande pump stängs av manuellt.",
    startPumpOnValveStart: "Slå på pump med ventiler",
    startPumpTip: "Om aktiv startas den tilldelade pumpen automatiskt när en ventil öppnas.",
    timing: "Tider och fördröjningar",
    pumpsAutoSwitched: "Pumpar styrs automatiskt",
    emergencyActivated: "NÖDSTOPP Aktiverat",
    emergencyReleased: "NÖDSTOPP Frigjort",
    actions: "Åtgärder",
    originManual: "Manuell",
    originTimer: "Timer",
    originTimetable: "Tidtabell",
    originWeb: "Web UI",
    originButton: "Fysisk knapp",
    originMqtt: "MQTT",
    scheduleAction: "Schemalägg",
    pleaseSelectChannel: "Välj minst en kanal.",
    pleaseSelectTime: "Vänligen välj en tid.",
    appTitle: "Trädgårdsbevattningssystem",
    emergencyBannerText: "NÖDSTOPP AKTIVT! Alla ventiler och pumpar är avstängda.",
    total: "Totalt",
    step: "Steg",
    end: "Slut",
    activeSince: "Aktiv sedan",
    today: "Idag",
    tomorrow: "Imorgon",
    day: "Dag",
    toggleAll: "Växla alla",
    noCircuits: "Inga kretsar",
    logSubtitle: "Bevattningshändelser ({count} händelser)",
    clearLog: "Rensa historik",
    clearLogConfirmTitle: "Rensa historik",
    clearLogConfirmText: "Är du säker på att du vill rensa hela bevattningshistoriken? Detta kan inte ångras.",
    tipSchedule: "Schemat startar automatiskt på aktiverade dagar vid den angivna tiden.",
    emergencyAct: "Nödstopp (På)",
    emergencyRel: "Nödstopp (Av)",
    scheduled: "Schemalagd",
    timerScheduledText: "Timer schemalagd",
    addSchedule: "Lägg till nytt schema",
    deleteSchedule: "Ta bort schema",
    scheduleTitle: "Schema",
    days: "Dagar",
    everyDay: "varje dag",
    daily: "Dagligen",
    weekdays: "Mån-Fre",
    weekend: "Lör-Sön",
    noDays: "Inga dagar",
    channelDelay: "Paus mellan zoner (sek)",
    tipChannelDelay: "Tid i sekunder som systemet pausar mellan två zoner.",
    seasonalAdjust: "Säsongsjustering (%)",
    tipSeasonalAdjust: "Procentuell multiplikator för alla zoners varaktighet (standard 100%).",
    pumpLeadTime: "Pump-förtid (sek)",
    tipPumpLeadTime: "Pumpen startar X sekunder innan ventilen öppnas för att bygga upp tryck.",
    pumpLagTime: "Pump-eftertid (sek)",
    tipPumpLagTime: "Pumpen fortsätter att gå i X sekunder efter att ventilen har stängts.",
    waterRestrictionsTitle: "Restriktionstider",
    waterRestrictionEnable: "Aktivera restriktioner vid vattenbrist",
    waterRestrictionBehavior: "Beteende under aktiv vattning",
    tipWaterRestriction: "Blockerar automatisk vattning under dygnets varmaste timmar för att minska avdunstning.",
    waterRestrictionAbort: "Avbryt aktiva cykler omedelbart",
    waterRestrictionFinish: "Låt aktiva cykler slutföras",
    waterRestrictionStartHour: "Restriktion start",
    waterRestrictionEndHour: "Restriktion slut",
    waterRestrictionTempThreshold: "Temperaturtröskel (°C)",
    waterRestrictionTempSource: "Temperaturkälla",
    waterRestrictionWarnManual: "Varning vid manuell bevattning",
    tipWaterRestrictionWarnManual: "Visar en bekräftelsevarning vid försök att manuellt bevattna under aktiva spärrtider.",
    waterRestrictionWarnTitle: "Vattenrestriktion aktiv!",
    waterRestrictionWarnManualMsg: "En vattenrestriktion är för närvarande aktiv (temperatur- eller tidsgränser överskridna). Vill du starta bevattningen manuellt ändå?",
    startAnyway: "Starta ändå",
    tempSourceAuto: "Automatiskt (Sensor med väder-fallback)",
    tempSourceWeather: "Vädertjänst",
    tempSourceSensor: "Lokal sensor",
    serialTimestamps: "Tidsstämplar",
    serialAutoscroll: "Autorullning",
    serialExport: "Exportera utdata",
    serialClear: "Rensa utdata",
    serialBack: "Tillbaka",
    serialConnecting: "Ansluter till konsollen...",
    serialConnected: "Seriell konsoll ansluten",
    serialDisconnected: "Konsoll frånkopplad",
    serialOpenNewTab: "Öppna i ny flik",
    weatherEnabled: "Väder aktiverat",
    tipWeatherEnabled: "Hämtar väderdata, visar på översikten och använder i bevattningslogiken.",
    weatherShowForecast: "Visa väderprognos",
    tipWeatherShowForecast: "Visar ett kort med temperatur, regnsannolikhet och väderikon på översikten.",
    weatherForecast: "Aktuellt väder & prognos",
    rainRisk: "Regnsannolikhet",
    weatherModel: "Vädermodell",
    tipWeatherModel: "Prognosmodell för Open-Meteo. 'Auto' väljer automatiskt den mest lämpliga modellen.",
    precipitationProbabilityForecast: "Tröskelvärde regnsannolikhet (%)",
    tipPrecipitationProbabilityForecast: "Hoppar bara över vattning om prognostiserad regnsannolikhet är över denna tröskel.",
    considerForecastProbability: "Ta hänsyn till regnsannolikhet",
    tipForecastProbability: "Hoppar bara över vattning om även den förutsagda regnsannolikheten överstiger tröskeln.",
    sunsetTime: "Solnedgång",
    source: "Källa",
    sensor: "Sensor",
    selectFile: "Välj fil...",
    w_clear: "Klart",
    w_partly_cloudy: "Halvklart",
    w_cloudy: "Molnigt",
    w_fog: "Dimma",
    w_drizzle: "Duggregn",
    w_rain: "Regn",
    w_snow: "Snö",
    w_rain_showers: "Regnskurar",
    w_thunderstorm: "Åska",
    builtBy: "Utvecklad av",
    creditsLicense: "GPLv3-licens · Öppen källkod",
    creditsViewSource: "Visa källkod på GitHub",
    soilMin: "Torrvärde (Min)",
    soilMax: "Våtvärde (Max)",
    tipSoilMin: "Uppmätt analogt värde i torr jord (eller i luft). Högre värden betyder torrare.",
    tipSoilMax: "Uppmätt analogt värde i mycket våt jord (eller i vatten). Lägre värden betyder blötare.",
    tipPowerPin: "Valfri GPIO-pin för strömförsörjning av sensorn. Lämna tom (-1) vid permanent ström.",
    offset: "Offset",
    tempOffset: "Temperatur-offset (°C)",
    humOffset: "Luftfuktighets-offset (%)",
    pressOffset: "Lufttrycks-offset (hPa)",
    soilOffset: "Markfukts-offset (%)",
    rainOffset: "Regn-offset (%)",
    tipOffset: "Korrigeringsvärde som adderas till eller subtraheras från mätvärden.",
    calibrate: "Kalibrera",
    calibTitle: "Kalibrering av markfuktighetssensor",
    calibRawValue: "Aktuellt ADC-råvärde",
    calibMinWet: "Våt (100% vatten)",
    calibMaxDry: "Torr (0% luft)",
    calibMoisturePreview: "Beräknad fuktighet",
    calibReset: "Återställ värden",
    calibApplyWet: "Sätt som våtvärde",
    calibApplyDry: "Sätt som torrvärde",
    calibApplyBoth: "Spara kalibrering",
    calibInstructions: "Kalibreringsguide:",
    calibStep1: "Håll sensorn torr i luften -> låt värdet stabiliseras -> 'Sätt aktuellt värde som torrt'.",
    calibStep2: "Sänk ner sensorn i ett glas vatten -> 'Sätt aktuellt värde som vått'.",
    calibStep3: "Klicka på 'Spara kalibrering' för att spara direkt i ESP32.",
    calibAppliedSuccess: "Kalibreringsvärden sparades framgångsrikt!",
    calibInvalidPin: "Välj först en giltig GPIO-datapin för sensorn.",
    powerConstant: "Kontinuerlig ström (ingen power-pin)",
    powerNotUsed: "Ström: ej ansluten",
    setupNewWifi: "Konfigurera nytt Wi-Fi...",
    autoRebootEnabled: "Aktivera daglig omstart",
    autoRebootHour: "Tid för omstart",
    tipAutoReboot: "Startar om ESP32 dagligen vid angiven tid för att förhindra minnesfragmentering.",
    buttonLock: "Knapplås (fysiska knappar)",
    tipButtonLock: "Låser fysiska knappar mot oavsiktlig användning. I nödstoppsläge upphäver 3s tryckning nödstoppet.",
    statusLedEnabled: "Aktivera status-LED",
    tipStatusLedEnabled: "Aktiverar global status-LED för att visa systemstatus.",
    statusLedPin: "Status-LED pin (GPIO)",
    maxLogEntries: "Maximalt antal loggar",
    tipMaxLogEntries: "Maximalt antal loggposter som ska visas/sparas (1-60).",
    appName: "App-namn",
    backupWarningTitle: "Fabriksåterställning",
    backupWarningText: "Varning: Detta raderar alla inställningar permanent. Vill du ladda ner en säkerhetskopia?",
    downloadBackup: "Ladda ner säkerhetskopia",
    proceedReset: "Återställ",
    activeLevel: "Aktiv nivå",
    tipActiveLevel: "Bestämmer aktiv nivå för regn: Active-Low (0V vid regn) eller Active-High (3.3V vid regn).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Lufttemp. & luftfuktighet.\\nSOIL_ANALOG/CAPACITIVE: Markfuktighet.\\nDS18B20: Marktemperatur.\\nRAIN_ANALOG/DIGITAL: Direkt regn.",
    tipDataPin: "GPIO-pinnen på ESP32 som sensorns datalinje är ansluten till.",
    tipI2cAddress: "I2C-adress för sensorn (t.ex. 0x76 eller 0x44). Om tom (-1) används bibliotekets standard.",
    rainSensorThreshold: "Regnsensortröskel (%)",
    unknown: "Okänd",
    inactive: "Inaktiv",
    scanning: "Söker nätverk...",
    noNetworks: "Inga nätverk hittades",
    scanFailed: "Sökning misslyckades",
    pinmapLoadError: "Fel vid inläsning av pin-karta",
    rr_POWERON_RESET: "Uppstart / Kallstart",
    rr_SW_RESET: "Programvaruomstart",
    rr_OWDT_RESET: "Watchdog-återställning",
    rr_DEEPSLEEP_RESET: "Vaknat från djupsömn",
    rr_SDIO_RESET: "SDIO-återställning",
    rr_TG0WDT_SYS_RESET: "Timergrupp 0 systemåterställning",
    rr_TG1WDT_SYS_RESET: "Timergrupp 1 systemåterställning",
    rr_RTCWDT_SYS_RESET: "RTC Watchdog systemåterställning",
    rr_INTRUSION_RESET: "Intrångsåterställning",
    rr_TGWDT_CPU_RESET: "Timergrupp Watchdog CPU-återställning",
    rr_SW_CPU_RESET: "Programvaru-CPU-återställning",
    rr_RTCWDT_CPU_RESET: "RTC CPU-återställning",
    rr_RTCWDT_BROWN_OUT_RESET: "Spänningsfall RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "RTC-återställning",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Sektion",
    diffParam: "Parameter",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Flödessensor",
    flowSensorLong: "Flödessensor & flödesmätare",
    flowRate: "Flödeshastighet",
    todayVolume: "Idag",
    sessionVolume: "Pågående bevattning",
    totalVolume: "Total volym",
    pulsesPerLiter: "Impulser / liter (K-faktor)",
    tipPulsesPerLiter: "Kalibreringsvärde för flödessensorn i impulser per liter (t.ex. 450 för YF-S201).",
    minFlowThreshold: "Min. flödesgräns (L/min)",
    tipMinFlowThreshold: "Minsta flödeshastighet för att registrera vattenflöde.",
    leakProtection: "Rörbrotts- & läckageskydd",
    tipLeakProtection: "Utlöser nödstopp om vattenflöde registreras utan några öppna ventiler (rörbrott eller läckage).",
    leakNoDemandTimeout: "Läckage-timeout utan ventil (sek)",
    tipLeakNoDemandTimeout: "Tid i sekunder som flöde tolereras utan öppna ventiler innan nödstopp utlöses.",
    dryRunProtection: "Torrkörningsskydd för pump",
    tipDryRunProtection: "Utlöser nödstopp om en pump går utan registrerat vattenflöde (tom cistern).",
    dryRunTimeout: "Torrkörnings-timeout pump (sek)",
    tipDryRunTimeout: "Tid i sekunder utan vattenflöde vid körande pump fram till skyddsavstängning.",
    resetFlow: "Återställ räknare",
    resetFlowToday: "Återställ idag",
    resetFlowTotal: "Återställ totalt",
    resetFlowTodayConfirm: "Vill du återställa dagens registrerade vattenvolym till 0?",
    resetFlowTotalConfirm: "Vill du återställa den totala ackumulerade livstidsvolymen till 0?",
    leakAlertUnintended: "LÄCKA DETEKTERAD: Flöde utan öppna ventiler!",
    leakAlertDryRun: "TORRKÖRNING: Pump aktiv utan vattenflöde!",
    enableFlowLogic: "Aktivera flödeslogik",
    tipEnableFlowLogic: "När aktiverad tillämpas följande flödessensorlogik.",
    synchronousWatering: "Synkron bevattning (parallellt läge)",
    tipSynchronousWatering: "När aktiverad öppnas alla valda zoner samtidigt och stängs individuellt efter sin körtid. Om inaktiverad körs zonerna sekventiellt efter varandra.",
    shtHeater: "Sensorvärmare (avdunstning av kondens)",
    tipShtHeater: "Aktiverar den interna värmaren i SHT3x/4x (SHT30/31/35, SHT40/41/45) för att förånga fukt eller kondens på sensormembranet.",
    heatNow: "Värm nu",
    heating: "Värmer...",
    cooling: "Kyler ner...",
    heaterDuration: "Värmetid",
    tipHeaterDuration: "Varaktighet för uppvärmning i sekunder (rekommenderas: 5-20s).",
    heaterAuto: "Automatisk avdunstning",
    tipHeaterAuto: "Aktiverar automatiskt uppvärmning enligt schema eller vid hög luftfuktighet.",
    heaterMode: "Utlösarläge",
    tipHeaterMode: "Välj om uppvärmning ska utlösas av schema, fuktighetströskel eller båda.",
    heaterModeSchedule: "Schema (fast tid)",
    heaterModeThreshold: "Fuktighetströskel (> X%)",
    heaterModeBoth: "Båda (schema och tröskel)",
    heaterTime: "Uppvärmningstid",
    tipHeaterTime: "Tid (TT:MM) när uppvärmningen startar på natten för att rensa kondens.",
    heaterThreshold: "Fuktighetströskel (%)",
    tipHeaterThreshold: "Starta uppvärmning när den relativa luftfuktigheten når eller överstiger detta värde.",
    heaterCooldown: "Väntetid / Cooldown (min)",
    tipHeaterCooldown: "Minsta paus mellan två automatiska värmecykler för att förhindra kontinuerliga loopar.",
    heaterStarted: "Sensorvärmare aktiverad",
    heaterFailed: "Kunde inte aktivera värmaren",
    heaterSensorOffline: "Sensor hittades inte eller offline",
    heaterCompleted: "Uppvärmning klar, sensorn svalnar",
  },
  // MARK: norwegian
  no: {
    dashboard: "Oversikt",
    timer: "Tidsur",
    schedule: "Tidsplan",
    settings: "Innstillinger",
    system: "System",
    emergency: "NØDSTOPP",
    emergencyRelease: "Frigi nødstopp",
    temperature: "Temperatur",
    humidity: "Luftfuktighet",
    soilMoisture: "Jordfuktighet",
    rainPast: "Nedbør",
    rainForecast: "Værvarsel",
    channels: "Kanaler",
    sensors: "Sensorer",
    network: "Nettverk",
    weather: "Vær",
    logic: "Logikk",
    automation: "Automatisering",
    mqtt: "MQTT",
    on: "PÅ",
    off: "AV",
    save: "Lagre",
    cancel: "Avbryt",
    close: "Lukk",
    pinmap: "Pin-oversikt",
    pinMapTitle: "GPIO Pin-oversikt ESP32-WROOM",
    pinMapType: "Type",
    pinMapStatus: "Status / Tildeling",
    pinMapUnused: "Ingen pinner tildelt",
    start: "Start",
    stop: "Stopp",
    duration: "Varighet",
    min: "min",
    enabled: "Aktivert",
    disabled: "Deaktivert",
    name: "Navn",
    type: "Type",
    valve: "Ventil",
    pump: "Pumpe",
    action: "Handling",
    relayPin: "Relé-pin",
    buttonPin: "Knapp-pin",
    ledPin: "LED-pin",
    maxRunTime: "Maks kjøretid (minutter)",
    pumpAssignment: "Pumpetildeling",
    none: "Ingen",
    addChannel: "Legg til kanal",
    removeChannel: "Fjern kanal",
    saved: "Lagret!",
    channelLabel: "Kanal",
    sensorLabel: "Sensor",
    maxNineChannels: "Maks 9 kanaler mulig",
    maxSixSensors: "Maks 6 sensorer mulig",
    minOneChannel: "Minst én kanal kreves",
    tipSensorEnabled: "Aktiver eller deaktiver denne sensoren",
    reloadTitleUpdate: "Oppdater for å oppdatere titler",
    espTime: "ESP-tid",
    error: "Feil",
    timerSettings: "Tidsurinnstillinger",
    scheduleTime: "Starttid",
    selectChannels: "Velg kanaler",
    startNow: "Start nå",
    stopAll: "Stopp alle",
    monday: "Mandag",
    tuesday: "Tirsdag",
    wednesday: "Onsdag",
    thursday: "Torsdag",
    friday: "Fredag",
    saturday: "Lørdag",
    sunday: "Søndag",
    mon: "Mandag",
    tue: "Tirsdag",
    wed: "Onsdag",
    thu: "Torsdag",
    fri: "Fredag",
    sat: "Lørdag",
    sun: "Søndag",
    active: "Aktiv",
    time: "Tid",
    edit: "Rediger",
    moveUp: "Flytt opp",
    moveDown: "Flytt ned",
    deleteEntry: "Slett",
    hostname: "Vertsnavn",
    ntpServer: "NTP-server",
    timezone: "Tidssone",
    offlineMode: "Frakoblet modus",
    tipOfflineMode: "Deaktiverer Wi-Fi-tilkoblingsforsøk ved oppstart og starter AP permanent for lokal kontroll.",
    syncTime: "Synkroniser systemtid",
    syncTimeBtn: "Synkroniser nå",
    syncTimeTip: "Synkroniserer ESP32-klokken med systemtiden i nettleseren din eller NTP-serveren.",
    timeSyncedNtp: "Tid synkronisert med NTP-server!",
    timeSyncedManual: "Tid synkronisert med nettleser!",
    ssid: "SSID",
    password: "Passord",
    connect: "Koble til",
    scanNetworks: "Søk nettverk",
    weatherService: "Værtjeneste",
    lastWeatherUpdate: "Sist oppdatert",
    windSpeed: "Vindhastighet",
    soilMoistureSim: "Jordfuktighet (sim.)",
    soilTempSim: "Jordtemperatur (sim.)",
    apiKey: "API-nøkkel",
    latitude: "Breddegrad",
    longitude: "Lengdegrad",
    apPassword: "AP-passord",
    durationPast: "Tidligere regn (timer)",
    durationForecast: "Nedbørsvarsel (timer)",
    autoMode: "Automatisk modus",
    considerRain: "Ta hensyn til regn",
    considerForecast: "Ta hensyn til værvarsel",
    precipitationThreshold: "Nedbørsgrense (mm)",
    forecastThreshold: "Varselgrense (mm)",
    considerSunset: "Ta hensyn til solnedgang",
    mqttEnabled: "MQTT aktivert",
    mqttServer: "Broker",
    mqttPort: "Port",
    mqttUser: "Brukernavn",
    mqttPassword: "Passord",
    mqttTopic: "Emneprefiks",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Tilkoblet",
    mqttDisconnected: "Frakoblet",
    notConnected: "Ikke tilkoblet",
    restart: "Start på nytt",
    reset: "Fabrikkinnstillinger",
    downloadConfig: "Last ned konfigurasjon",
    uploadConfig: "Last opp konfigurasjon",
    resetConfirm: "Vil du virkelig tilbakestille alle innstillinger?",
    restartConfirm: "Starte ESP32 på nytt?",
    confirm: "Bekreft",
    version: "Versjon",
    ip: "IP-adresse",
    gateway: "Gateway",
    subnet: "Subnettmaske",
    macAddr: "MAC-adresse",
    chipModel: "Brikkemodell",
    uptime: "Oppetid",
    freeHeap: "Ledig minne (Heap)",
    minFreeHeap: "Min ledig RAM",
    flashSize: "Flash-størrelse",
    cpuTemp: "CPU-temperatur",
    maxAllocHeap: "Største ledige blokk",
    flashSpeed: "Flash-hastighet",
    flashMode: "Flash-modus",
    resetReasonLabel: "Årsak til siste oppstart",
    rr_poweron: "Oppstart (Power-on)",
    rr_ext: "Ekstern reset-pin",
    rr_sw: "Programvare-omstart",
    rr_panic: "Kjerne-panikk / Feil",
    rr_wdt: "Watchdog-omstart",
    rr_deepsleep: "Våknet fra dyp søvn",
    rr_brownout: "Spenningsfall (Brownout)",
    rr_unknown: "Ukjent",
    cpuFreq: "CPU-frekvens",
    filesystem: "Filsystem",
    sensorType: "Sensortype",
    dataPin: "Datapin",
    powerPin: "Strømpin",
    i2cAddress: "I2C-adresse",
    addSensor: "Legg til sensor",
    removeSensor: "Fjern sensor",
    available: "Tilgjengelig",
    unavailable: "Utilgjengelig",
    rebootRecommended: "Omstart anbefales",
    emergencyActive: "NØDSTOPP AKTIVT",
    wateringActive: "Vanning aktiv",
    noSensors: "Ingen sensorer konfigurert",
    refreshWeather: "Oppdater vær",
    webserial: "WebSerial",
    pinWarning: "Pin-advarsel",
    pinInUse: "Pin allerede i bruk",
    wifiConnected: "Tilkoblet",
    signal: "Signal",
    wifi: "Wi-Fi",
    log: "Historikk",
    noLogEntries: "Ingen vanningshendelser er registrert ennå.",
    logChannel: "Kanal",
    logStart: "Start",
    logEnd: "Slutt",
    logDuration: "Varighet",
    logOrigin: "Kilde",
    logDate: "Dato",
    timerDuration: "Tidsur-varighet (minutter)",
    timerScheduled: "Planlagt start",
    soilMoistureMode: "Ta hensyn til jordfuktighet",
    soilMoistureThreshold: "Terskel for jordfuktighet (%)",
    frostProtection: "Frostbeskyttelse",
    frostTemperature: "Frosttemperatur (°C)",
    frostValveProtection: "Ventilfrostbeskyttelse (åpne ventiler uten pumpe)",
    rainSensor: "Regnsensor",
    rainSensorPin: "Regnsensor GPIO-pin",
    rainSensorActiveHigh: "Regnsensor Active-High",
    useRainSensor: "Bruk regnsensor",
    nextSchedule: "Neste tidsplan",
    noSchedule: "Ingen tidsplan aktiv",
    recentActivity: "Nylig aktivitet",
    noWeatherData: "Ingen data",
    customTz: "Egendefinert tidssone (POSIX)",
    selectSensor: "Velg sensor",
    noSensorAvailable: "Ingen sensor tilgjengelig",
    soilSensorSelect: "Jordsensor",
    tipSensor: "Velg sensor for å måle denne kanalen",
    tipAction: "Handling",
    tipChannelType: "Kanaltype (pumpe eller ventil)",
    rainMin: "Min. regn",
    rainMax: "Maks. regn",
    tipRainMin: "Minst regnmengde for forsinkelse",
    tipRainMax: "Regnmengde for å hoppe over vanning helt",
    resetAllSchedules: "Tilbakestill alle tidsplaner",
    resetSchedulesConfirmTitle: "Tilbakestill tidsplaner",
    resetSchedulesConfirmText: "Er du sikker på at du vil slette alle tidsplaner? Dette tilbakestiller alle tider og ukedager.",
    tipStopValves: "Hvis aktivert: Manuell avstenging av en pumpe lukker automatisk alle ventiler som bruker den.",
    tipAutoMode: "Når aktivert hoppes tidsplaner over under visse forhold (regn, frost, jordfuktighet).",
    tipRain: "Hopper over vanning hvis målt nedbør overstiger terskelen.",
    tipForecast: "Hopper over vanning hvis varslet nedbør overstiger terskelen.",
    tipSunset: "Start vanning først etter solnedgang for å minimere fordampning.",
    tipSoilMoisture: "Hopper over vanning hvis jordfuktigheten overstiger terskelen. Krever kalibrert sensor.",
    tipFrost: "Forhindrer vanning ved temperaturer under terskelen for å unngå frostskader.",
    tipFrostValve: "Åpner ventiler uten pumpe ved frost for å forhindre frostsprengning i rør.",
    tipRainSensor: "Hopper automatisk over vanning ved oppdaget regn. Støtter digitale og analoge sensorer.",
    tipPump: "Tildeler en pumpe til denne ventilen som automatisk slås på og av sammen.",
    tipMaxRunTime: "Maksimal driftstid i minutter. Sikkerhetsfunksjon mot utilsiktet kontinuerlig drift.",
    tipEnabled: "Når deaktivert hoppes denne kanalen over i tidsplaner og tidsur. Manuell kontroll forblir mulig.",
    tipTimerDuration: "Varighet i minutter som hver valgte krets vannes sekvensielt.",
    tipTimerScheduled: "Når aktivert starter tidsuret automatisk på det angitte tidspunktet.",
    tipHostname: "Navn på ESP32 på nettverket (mDNS). Tilgjengelig på http://hostname.local",
    tipNtp: "Tidsserver for automatisk tidssynkronisering.",
    tipTimezone: "Tidssone i POSIX-format for riktig tidsberegning.",
    tipWeatherService: "Velg leverandør av værdata.",
    tipMqtt: "MQTT-broker for integrasjon i smarthussystemer som Home Assistant.",
    tipMqttHA: "Automatisk oppdagelse av Home Assistant via MQTT Discovery.",
    tipRelayPin: "GPIO-pin for relémodul. Må være en utgangspin. La stå tomt eller -1 for å deaktivere.",
    tipButtonPin: "GPIO-pin for fysisk knapp. Kun-inngang-pinner (34-39) krever ekstern motstand.",
    tipLedPin: "GPIO-pin for status-LED. Blinker under automatisk vanning, lyser fast ved manuell.",
    pumpAssigned: "via",
    stopValvesOnPumpStop: "Lukk ventiler ved pumpestopp",
    stopValvesTip: "Hvis aktiv, lukkes alle ventiler når den tilknyttede pumpen stoppes manuelt.",
    startPumpOnValveStart: "Slå på pumpe med ventiler",
    startPumpTip: "Hvis aktiv, startes den tildelte pumpen automatisk når en ventil åpnes.",
    timing: "Tider og forsinkelser",
    pumpsAutoSwitched: "Pumper styres automatisk",
    emergencyActivated: "NØDSTOPP Aktivert",
    emergencyReleased: "NØDSTOPP Frigitt",
    actions: "Handlinger",
    originManual: "Manuell",
    originTimer: "Tidsur",
    originTimetable: "Tidsplan",
    originWeb: "Web UI",
    originButton: "Fysisk knapp",
    originMqtt: "MQTT",
    scheduleAction: "Planlegg",
    pleaseSelectChannel: "Vennligst velg minst én kanal.",
    pleaseSelectTime: "Vennligst velg et tidspunkt.",
    appTitle: "Hagevanningssystem",
    emergencyBannerText: "NØDSTOPP AKTIVT! Alle ventiler og pumper er slått av.",
    total: "Totalt",
    step: "Trinn",
    end: "Slutt",
    activeSince: "Aktiv siden",
    today: "I dag",
    tomorrow: "I morgen",
    day: "Dag",
    toggleAll: "Veksle alle",
    noCircuits: "Ingen kretser",
    logSubtitle: "Vanningshendelser ({count} hendelser)",
    clearLog: "Tøm historikk",
    clearLogConfirmTitle: "Tøm historikk",
    clearLogConfirmText: "Er du sikker på at du vil tømme hele vanningshistorikken? Dette kan ikke angres.",
    tipSchedule: "Tidsplanen starter automatisk på aktiverte dager på det angitte tidspunktet.",
    emergencyAct: "Nødstopp (På)",
    emergencyRel: "Nødstopp (Av)",
    scheduled: "Planlagt",
    timerScheduledText: "Tidsur planlagt",
    addSchedule: "Legg til ny tidsplan",
    deleteSchedule: "Slett tidsplan",
    scheduleTitle: "Tidsplan",
    days: "Dager",
    everyDay: "hver dag",
    daily: "Daglig",
    weekdays: "Man-Fre",
    weekend: "Lør-Søn",
    noDays: "Ingen dager",
    channelDelay: "Pause mellom soner (sek)",
    tipChannelDelay: "Tid i sekunder systemet venter mellom to soner.",
    seasonalAdjust: "Sesongjustering (%)",
    tipSeasonalAdjust: "Prosentvis multiplikator for varigheten av alle soner (standard 100%).",
    pumpLeadTime: "Pumpe-fortid (sek)",
    tipPumpLeadTime: "Pumpen starter X sekunder før ventilen åpnes for å bygge opp trykk.",
    pumpLagTime: "Pumpe-ettertid (sek)",
    tipPumpLagTime: "Pumpen fortsetter å gå i X sekunder etter at ventilen er lukket.",
    waterRestrictionsTitle: "Spærretider",
    waterRestrictionEnable: "Aktiver restriksjoner ved vannmangel",
    waterRestrictionBehavior: "Atferd under aktiv vanning",
    tipWaterRestriction: "Blokkerer automatisk vanning under døgnets varmeste timer for å redusere fordamping.",
    waterRestrictionAbort: "Avbryt aktive sykluser umiddelbart",
    waterRestrictionFinish: "La aktive sykluser fullføre",
    waterRestrictionStartHour: "Restriksjon start",
    waterRestrictionEndHour: "Restriksjon slutt",
    waterRestrictionTempThreshold: "Temperaturgrense (°C)",
    waterRestrictionTempSource: "Temperaturkilde",
    waterRestrictionWarnManual: "Advarsel ved manuell vanning",
    tipWaterRestrictionWarnManual: "Viser en bekreftelsesadvarsel ved forsøk på manuell vanning under aktive sperretider.",
    waterRestrictionWarnTitle: "Vannrestriksjon aktiv!",
    waterRestrictionWarnManualMsg: "En vannrestriksjon er for øyeblikket aktiv (temperatur- eller tidsgrenser overskredet). Vil du starte vanningen manuelt likevel?",
    startAnyway: "Start likevel",
    tempSourceAuto: "Automatisk (Sensor med vær-fallback)",
    tempSourceWeather: "Værtjeneste",
    tempSourceSensor: "Lokal sensor",
    serialTimestamps: "Tidsstempler",
    serialAutoscroll: "Automatisk rulling",
    serialExport: "Eksporter utdata",
    serialClear: "Tøm utdata",
    serialBack: "Tilbake",
    serialConnecting: "Kobler til konsoll...",
    serialConnected: "Seriell konsoll tilkoblet",
    serialDisconnected: "Konsoll frakoblet",
    serialOpenNewTab: "Åpne i ny fane",
    weatherEnabled: "Vær aktivert",
    tipWeatherEnabled: "Henter værdata, viser på oversikten og bruker i vanningslogikken.",
    weatherShowForecast: "Vis værvarsel",
    tipWeatherShowForecast: "Viser et kort med temperatur, regnsannsynlighet og værikon på oversikten.",
    weatherForecast: "Gjeldende vær & varsel",
    rainRisk: "Regnsannsynlighet",
    weatherModel: "Værmodell",
    tipWeatherModel: "Varslingsmodell for Open-Meteo. 'Auto' velger automatisk den best egnede modellen.",
    precipitationProbabilityForecast: "Terskelverdi for regnsannsynlighet (%)",
    tipPrecipitationProbabilityForecast: "Hopper bare over vanning hvis varslet regnsannsynlighet er over denne terskelen.",
    considerForecastProbability: "Ta hensyn til regnsannsynlighet",
    tipForecastProbability: "Hopper bare over vanning hvis også den varslede regnsannsynligheten overstiger terskelen.",
    sunsetTime: "Solnedgang",
    source: "Kilde",
    sensor: "Sensor",
    selectFile: "Velg fil...",
    w_clear: "Klart",
    w_partly_cloudy: "Delvis skyet",
    w_cloudy: "Skyet",
    w_fog: "Tåke",
    w_drizzle: "Yr",
    w_rain: "Regn",
    w_snow: "Snø",
    w_rain_showers: "Regnbyger",
    w_thunderstorm: "Tordenvær",
    builtBy: "Utviklet av",
    creditsLicense: "GPLv3-lisens · Åpen kildekode",
    creditsViewSource: "Se kildekode på GitHub",
    soilMin: "Tørrverdi (Min)",
    soilMax: "Våtverdi (Maks)",
    tipSoilMin: "Målt analog verdi i tørr jord (eller i luft). Høyere verdier betyr tørrere.",
    tipSoilMax: "Målt analog verdi i veldig våt jord (eller i vann). Lavere verdier betyr våtere.",
    tipPowerPin: "Valgfri GPIO-pin for strømforsyning av sensoren. La stå tom (-1) ved permanent strøm.",
    offset: "Forskyvning (Offset)",
    tempOffset: "Temperatur-offset (°C)",
    humOffset: "Fuktighets-offset (%)",
    pressOffset: "Lufttrykk-offset (hPa)",
    soilOffset: "Jordfukt-offset (%)",
    rainOffset: "Regn-offset (%)",
    tipOffset: "Korreksjonsverdi lagt til eller trukket fra målinger.",
    calibrate: "Kalibrer",
    calibTitle: "Kalibrering av jordfuktighetssensor",
    calibRawValue: "Nåværende ADC-råverdi",
    calibMinWet: "Våt (100% vann)",
    calibMaxDry: "Tørr (0% luft)",
    calibMoisturePreview: "Beregnet fuktighet",
    calibReset: "Tilbakestill verdier",
    calibApplyWet: "Sett som våtverdi",
    calibApplyDry: "Sett som tørrverdi",
    calibApplyBoth: "Lagre kalibrering",
    calibInstructions: "Kalibreringsveiledning:",
    calibStep1: "Hold sensoren tørr i luften -> la verdien stabilisere seg -> 'Sett nåværende verdi som tørr'.",
    calibStep2: "Senk sensoren ned i et glass vann -> 'Sett nåværende verdi som våt'.",
    calibStep3: "Trykk på 'Lagre kalibrering' for å lagre direkte i ESP32.",
    calibAppliedSuccess: "Kalibreringsverdier ble lagret!",
    calibInvalidPin: "Vennligst velg en gyldig GPIO-datapin for sensoren først.",
    powerConstant: "Kontinuerlig strøm (ingen power-pin)",
    powerNotUsed: "Strøm: ikke tilkoblet",
    setupNewWifi: "Konfigurer nytt Wi-Fi...",
    autoRebootEnabled: "Aktiver daglig omstart",
    autoRebootHour: "Tidspunkt for omstart",
    tipAutoReboot: "Starter ESP32 på nytt daglig på angitt tidspunkt for å forhindre minnefragmentering.",
    buttonLock: "Knappelås (fysiske knapper)",
    tipButtonLock: "Låser fysiske knapper mot utilsiktet bruk. I nødstoppmodus vil et 3 sekunders trykk oppheve nødstoppet.",
    statusLedEnabled: "Aktiver status-LED",
    tipStatusLedEnabled: "Aktiverer global status-LED for å vise systemtilstand.",
    statusLedPin: "Status-LED pin (GPIO)",
    maxLogEntries: "Maksimalt antall loggføringer",
    tipMaxLogEntries: "Maksimalt antall loggføringer som skal vises/lagres (1-60).",
    appName: "App-navn",
    backupWarningTitle: "Fabrikkinnstillinger",
    backupWarningText: "Advarsel: Dette sletter alle innstillinger permanent. Vil du laste ned en sikkerhetskopi?",
    downloadBackup: "Last ned sikkerhetskopi",
    proceedReset: "Tilbakestill",
    activeLevel: "Aktivt nivå",
    tipActiveLevel: "Bestemmer aktivt nivå for regn: Active-Low (0V ved regn) eller Active-High (3.3V ved regn).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Lufttemp. & luftfuktighet.\\nSOIL_ANALOG/CAPACITIVE: Jordfuktighet.\\nDS18B20: Jordtemperatur.\\nRAIN_ANALOG/DIGITAL: Direkte regn.",
    tipDataPin: "GPIO-pinnen på ESP32 som sensorens datalinje er koblet til.",
    tipI2cAddress: "I2C-adresse for sensoren (f.eks. 0x76 eller 0x44). Hvis tom (-1), brukes standarden.",
    rainSensorThreshold: "Regnsensorterskel (%)",
    unknown: "Ukjent",
    inactive: "Inaktiv",
    scanning: "Søker etter nettverk...",
    noNetworks: "Ingen nettverk funnet",
    scanFailed: "Søking mislyktes",
    pinmapLoadError: "Feil ved innlasting av pin-oversikt",
    rr_POWERON_RESET: "Oppstart / Kaldstart",
    rr_SW_RESET: "Programvareomstart",
    rr_OWDT_RESET: "Watchdog-omstart",
    rr_DEEPSLEEP_RESET: "Våknet fra dyp søvn",
    rr_SDIO_RESET: "SDIO-omstart",
    rr_TG0WDT_SYS_RESET: "Timergruppe 0 systemomstart",
    rr_TG1WDT_SYS_RESET: "Timergruppe 1 systemomstart",
    rr_RTCWDT_SYS_RESET: "RTC Watchdog systemomstart",
    rr_INTRUSION_RESET: "Innbruddsomstart",
    rr_TGWDT_CPU_RESET: "Timergruppe Watchdog CPU-omstart",
    rr_SW_CPU_RESET: "Programvare-CPU-omstart",
    rr_RTCWDT_CPU_RESET: "RTC CPU-omstart",
    rr_RTCWDT_BROWN_OUT_RESET: "Spenningsfall RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "RTC-omstart",
    configDiffTitle: "Configuration Diff & Safety Check",
    configDiffSubtitle: "Review all changes and hardware pin assignments before applying:",
    configDiffNoChanges: "No changes detected compared to the active configuration.",
    configDiffApply: "Apply Configuration & Reload",
    pinConflictDetected: "CRITICAL PIN CONFLICTS DETECTED",
    flashPinWarningText: "Uses internal SPI flash pins (GPIO 6-11)! This will cause boot loops or crashes!",
    inputOnlyPinWarningText: "Input-only pins (GPIO 34-39) cannot be used as relay or LED outputs!",
    duplicatePinWarningText: "A GPIO pin is assigned multiple times:",
    oldVal: "Current",
    diffSection: "Seksjon",
    diffParam: "Parameter",
    newVal: "New",
    sectionChanged: "Changes",
    invalidConfigFile: "Invalid configuration file (not valid ESP32 sprinkler JSON).",
    flowSensor: "Gjennomstrømning",
    flowSensorLong: "Gjennomstrømningssensor & vannmåler",
    flowRate: "Strømningshastighet",
    todayVolume: "I dag",
    sessionVolume: "Pågående vanning",
    totalVolume: "Totalvolum",
    pulsesPerLiter: "Pulser / liter (K-faktor)",
    tipPulsesPerLiter: "Kalibreringsverdi for strømningssensoren i pulser per liter (f.eks. 450 for YF-S201).",
    minFlowThreshold: "Min. strømningsgrense (L/min)",
    tipMinFlowThreshold: "Laveste strømningshastighet for å registrere vannstrøm.",
    leakProtection: "Rørbrudd- & lekkasjebeskyttelse",
    tipLeakProtection: "Utløser nødstopp hvis det registreres vannstrøm uten åpne ventiler (rørbrudd eller lekkasje).",
    leakNoDemandTimeout: "Lekkasje-tidsavbrudd uten ventil (sek)",
    tipLeakNoDemandTimeout: "Varighet i sekunder vannstrøm tolereres uten åpne ventiler før nødstopp utløses.",
    dryRunProtection: "Tørrkjøringsbeskyttelse for pumpe",
    tipDryRunProtection: "Utløser nødstopp hvis en pumpe går uten registrert vannstrøm (tom sisterne).",
    dryRunTimeout: "Tørrkjøring-tidsavbrudd pumpe (sek)",
    tipDryRunTimeout: "Varighet i sekunder uten vannstrøm ved kjørende pumpe frem til utkobling.",
    resetFlow: "Tilbakestill tellere",
    resetFlowToday: "Tilbakestill i dag",
    resetFlowTotal: "Tilbakestill totalt",
    resetFlowTodayConfirm: "Vil du tilbakestille dagens registrerte vannvolum til 0?",
    resetFlowTotalConfirm: "Vil du tilbakestille det totale akkumulerte vannvolumet til 0?",
    leakAlertUnintended: "LEKKASJE OPPDAGET: Strømning uten åpne ventiler!",
    leakAlertDryRun: "TØRRKJØRING: Pumpe aktiv uten vannstrøm!",
    enableFlowLogic: "Aktiver strømningslogikk",
    tipEnableFlowLogic: "Når aktivert, brukes den påfølgende strømningssensorlogikken.",
    synchronousWatering: "Synkron vanning (parallell modus)",
    tipSynchronousWatering: "Når aktivert åpner alle valgte soner samtidig og stenger individuelt etter sin kjøretid. Hvis deaktivert, kjører sonene sekvensielt etter hverandre.",
    shtHeater: "Sensorvarmer (fjerning av kondens)",
    tipShtHeater: "Aktiverer den interne varmeren i SHT3x/4x (SHT30/31/35, SHT40/41/45) for å fordampe fukt eller kondens på sensormembranen.",
    heatNow: "Varm opp nå",
    heating: "Varmer...",
    cooling: "Kjøler ned...",
    heaterDuration: "Varmetid",
    tipHeaterDuration: "Varighet for oppvarming i sekunder (anbefalt: 5-20s).",
    heaterAuto: "Automatisk avdugging",
    tipHeaterAuto: "Aktiverer automatisk oppvarming etter tidsplan eller ved høy luftfuktighet.",
    heaterMode: "Utløsermodus",
    tipHeaterMode: "Velg om oppvarming skal utløses av tidsplan, fuktighetsterskel eller begge deler.",
    heaterModeSchedule: "Tidsplan (fast tid)",
    heaterModeThreshold: "Fuktighetsterskel (> X%)",
    heaterModeBoth: "Begge (tidsplan og terskel)",
    heaterTime: "Oppvarmingstidspunkt",
    tipHeaterTime: "Tidspunkt (TT:MM) når oppvarmingen starter om natten for å fjerne kondens.",
    heaterThreshold: "Fuktighetsterskel (%)",
    tipHeaterThreshold: "Utløs oppvarming når den relative luftfuktigheten når eller overstiger denne verdien.",
    heaterCooldown: "Ventetid / Cooldown (min)",
    tipHeaterCooldown: "Minimumspause mellom to automatiske varmesykluser for å forhindre kontinuerlige looper.",
    heaterStarted: "Sensorvarmer aktivert",
    heaterFailed: "Kunne ikke aktivere varmer",
    heaterSensorOffline: "Sensor ikke funnet eller offline",
    heaterCompleted: "Oppvarming fullført, sensor kjøler ned",
  },
  // MARK: czech
  cs: {
    dashboard: "Přehled",
    timer: "Časovač",
    schedule: "Harmonogram",
    settings: "Nastavení",
    system: "Systém",
    emergency: "NOUZOVÉ ZASTAVENÍ",
    emergencyRelease: "Uvolnit nouzové zastavení",
    temperature: "Teplota",
    humidity: "Vlhkost vzduchu",
    soilMoisture: "Vlhkost půdy",
    rainPast: "Srážky",
    rainForecast: "Předpověď",
    channels: "Kanály",
    sensors: "Senzory",
    network: "Síť",
    weather: "Počasí",
    logic: "Logika",
    automation: "Automatizace",
    mqtt: "MQTT",
    on: "ZAP",
    off: "VYP",
    save: "Uložit",
    cancel: "Zrušit",
    close: "Zavřít",
    pinmap: "Mapa pinů",
    pinMapTitle: "Mapa pinů GPIO ESP32-WROOM",
    pinMapType: "Typ",
    pinMapStatus: "Stav / Přiřazení",
    pinMapUnused: "Žádné piny nepřiřazeny",
    start: "Start",
    stop: "Stop",
    duration: "Doba trvání",
    min: "min",
    enabled: "Povoleno",
    disabled: "Zakázáno",
    name: "Název",
    type: "Typ",
    valve: "Ventil",
    pump: "Čerpadlo",
    action: "Akce",
    relayPin: "Pin relé",
    buttonPin: "Pin tlačítka",
    ledPin: "Pin LED",
    maxRunTime: "Max doba chodu (minuty)",
    pumpAssignment: "Přiřazení čerpadla",
    none: "Žádný",
    addChannel: "Přidat kanál",
    removeChannel: "Odebrat kanál",
    saved: "Uloženo!",
    channelLabel: "Kanál",
    sensorLabel: "Senzor",
    maxNineChannels: "Maximálně 9 kanálů",
    maxSixSensors: "Maximálně 6 senzorů",
    minOneChannel: "Je vyžadován alespoň jeden kanál",
    tipSensorEnabled: "Povolit nebo zakázat tento senzor",
    reloadTitleUpdate: "Znovu načíst pro aktualizaci názvů",
    espTime: "Čas ESP",
    error: "Chyba",
    timerSettings: "Nastavení časovače",
    scheduleTime: "Čas spuštění",
    selectChannels: "Vybrat kanály",
    startNow: "Spustit nyní",
    stopAll: "Zastavit vše",
    monday: "Pondělí",
    tuesday: "Úterý",
    wednesday: "Středa",
    thursday: "Čtvrtek",
    friday: "Pátek",
    saturday: "Sobota",
    sunday: "Neděle",
    mon: "Pondělí",
    tue: "Úterý",
    wed: "Středa",
    thu: "Čtvrtek",
    fri: "Pátek",
    sat: "Sobota",
    sun: "Neděle",
    active: "Aktivní",
    time: "Čas",
    edit: "Upravit",
    moveUp: "Posunout nahoru",
    moveDown: "Posunout dolů",
    deleteEntry: "Smazat",
    hostname: "Název hostitele",
    ntpServer: "Server NTP",
    timezone: "Časové pásmo",
    offlineMode: "Režim offline",
    tipOfflineMode: "Zabrání pokusům o připojení k Wi-Fi při startu a spustí přístupový bod trvale pro místní ovládání.",
    syncTime: "Synchronizovat systémový čas",
    syncTimeBtn: "Synchronizovat nyní",
    syncTimeTip: "Synchronizuje hodiny ESP32 se systémovým časem vašeho prohlížeče nebo NTP serveru.",
    timeSyncedNtp: "Čas byl úspěšně synchronizován s NTP serverem!",
    timeSyncedManual: "Čas byl úspěšně synchronizován s prohlížečem!",
    ssid: "SSID",
    password: "Heslo",
    connect: "Připojit",
    scanNetworks: "Hledat sítě",
    weatherService: "Meteorologická služba",
    lastWeatherUpdate: "Poslední aktualizace",
    windSpeed: "Rychlost větru",
    soilMoistureSim: "Vlhkost půdy (sim.)",
    soilTempSim: "Teplota půdy (sim.)",
    apiKey: "Klíč API",
    latitude: "Zeměpisná šířka",
    longitude: "Zeměpisná délka",
    apPassword: "Heslo přístupového bodu",
    durationPast: "Dřívější déšť (hodiny)",
    durationForecast: "Předpověď deště (hodiny)",
    autoMode: "Automatický režim",
    considerRain: "Zohlednit déšť",
    considerForecast: "Zohlednit předpověď",
    precipitationThreshold: "Práh srážek (mm)",
    forecastThreshold: "Práh předpovědi (mm)",
    considerSunset: "Zohlednit západ slunce",
    mqttEnabled: "MQTT povoleno",
    mqttServer: "Broker",
    mqttPort: "Port",
    mqttUser: "Uživatel",
    mqttPassword: "Heslo",
    mqttTopic: "Prefix tématu",
    mqttHA: "Home Assistant Discovery",
    mqttConnected: "Připojeno",
    mqttDisconnected: "Odpojeno",
    notConnected: "Nepřipojeno",
    restart: "Restartovat",
    reset: "Tovární nastavení",
    downloadConfig: "Stáhnout konfiguraci",
    uploadConfig: "Nahrát konfiguraci",
    resetConfirm: "Opravdu chcete obnovit všechna nastavení?",
    restartConfirm: "Restartovat ESP32?",
    confirm: "Potvrdit",
    version: "Verze",
    ip: "IP adresa",
    gateway: "Brána",
    subnet: "Maska podsítě",
    macAddr: "MAC adresa",
    chipModel: "Model čipu",
    uptime: "Doba běhu",
    freeHeap: "Volná paměť (Heap)",
    minFreeHeap: "Min. volná RAM",
    flashSize: "Velikost paměti Flash",
    cpuTemp: "Teplota procesoru",
    maxAllocHeap: "Největší volný blok",
    flashSpeed: "Rychlost Flash",
    flashMode: "Režim Flash",
    resetReasonLabel: "Důvod posledního startu",
    rr_poweron: "Zapnutí napájení",
    rr_ext: "Externí resetovací pin",
    rr_sw: "Softwarový restart",
    rr_panic: "Pád systému / Výjimka",
    rr_wdt: "Reset Watchdog",
    rr_deepsleep: "Probuzení z hlubokého spánku",
    rr_brownout: "Pokles napětí (Brownout)",
    rr_unknown: "Neznámý",
    cpuFreq: "Frekvence procesoru",
    filesystem: "Souborový systém",
    sensorType: "Typ senzoru",
    dataPin: "Datový pin",
    powerPin: "Napájecí pin",
    i2cAddress: "I2C adresa",
    addSensor: "Přidat senzor",
    removeSensor: "Odebrat senzor",
    available: "Dostupný",
    unavailable: "Nedostupný",
    rebootRecommended: "Doporučen restart",
    emergencyActive: "NOUZOVÉ ZASTAVENÍ AKTIVNÍ",
    wateringActive: "Zavlažování aktivní",
    noSensors: "Nejsou nakonfigurovány žádné senzory",
    refreshWeather: "Aktualizovat počasí",
    webserial: "WebSerial",
    pinWarning: "Varování pinu",
    pinInUse: "Pin je již obsazen",
    wifiConnected: "Připojeno",
    signal: "Signál",
    wifi: "Wi-Fi",
    log: "Historie",
    noLogEntries: "Zatím nebyly zaznamenány žádné zavlažovací události.",
    logChannel: "Kanál",
    logStart: "Start",
    logEnd: "Konec",
    logDuration: "Doba trvání",
    logOrigin: "Zdroj",
    logDate: "Datum",
    timerDuration: "Doba časovače (minuty)",
    timerScheduled: "Plánovaný start",
    soilMoistureMode: "Zohlednit vlhkost půdy",
    soilMoistureThreshold: "Práh vlhkosti půdy (%)",
    frostProtection: "Ochrana proti mrazu",
    frostTemperature: "Teplota mrazu (°C)",
    frostValveProtection: "Ochrana ventilů proti mrazu (otevřít ventily bez čerpadla)",
    rainSensor: "Dešťový senzor",
    rainSensorPin: "GPIO pin dešťového senzoru",
    rainSensorActiveHigh: "Dešťový senzor Active-High",
    useRainSensor: "Použít dešťový senzor",
    nextSchedule: "Další harmonogram",
    noSchedule: "Žádný aktivní plán",
    recentActivity: "Nedávná aktivita",
    noWeatherData: "Žádná data",
    customTz: "Vlastní časové pásmo (POSIX)",
    selectSensor: "Vybrat senzor",
    noSensorAvailable: "Není k dispozici žádný senzor",
    soilSensorSelect: "Půdní senzor",
    tipSensor: "Vyberte senzor pro měření tohoto kanálu",
    tipAction: "Akce",
    tipChannelType: "Typ kanálu (čerpadlo nebo ventil)",
    rainMin: "Min. déšť",
    rainMax: "Max. déšť",
    tipRainMin: "Minimální množství srážek pro odložení",
    tipRainMax: "Množství srážek pro úplné přeskočení zavlažování",
    resetAllSchedules: "Obnovit všechny harmonogramy",
    resetSchedulesConfirmTitle: "Obnovit harmonogramy",
    resetSchedulesConfirmText: "Opravdu chcete smazat všechny harmonogramy? Tím se resetují všechny časy a dny v týdnu.",
    tipStopValves: "Pokud je povoleno: Ruční vypnutí čerpadla automaticky uzavře všechny ventily, které toto čerpadlo používají.",
    tipAutoMode: "Pokud je povoleno, plány budou za určitých podmínek (déšť, mráz, vlhkost půdy) přeskočeny.",
    tipRain: "Přeskočí zavlažování, pokud naměřené srážky překročí práh.",
    tipForecast: "Přeskočí zavlažování, pokud předpovídané srážky překročí práh.",
    tipSunset: "Spustí zavlažování až po západu slunce pro minimalizaci odpařování.",
    tipSoilMoisture: "Přeskočí zavlažování, pokud vlhkost půdy překročí práh. Vyžaduje kalibrovaný senzor.",
    tipFrost: "Zabrání zavlažování při teplotách pod prahovou hodnotou, aby nedošlo k poškození mrazem.",
    tipFrostValve: "Při mrazu otevírá ventily bez spuštění čerpadla, aby se zabránilo zamrznutí potrubí.",
    tipRainSensor: "Při zjištění deště automaticky přeskočí zavlažování. Podporuje digitální i analogové senzory.",
    tipPump: "Přiřadí k tomuto ventilu čerpadlo, které se bude automaticky spínat společně s ním.",
    tipMaxRunTime: "Maximální doba běhu v minutách. Bezpečnostní pojistka proti nechtěnému trvalému provozu.",
    tipEnabled: "Při zakázání je tento kanál v plánech a časovači přeskočen. Ruční ovládání zůstává možné.",
    tipTimerDuration: "Doba v minutách, po kterou se bude každý vybraný okruh postupně zavlažovat.",
    tipTimerScheduled: "Pokud je povoleno, časovač se spustí automaticky v nastavený čas.",
    tipHostname: "Název ESP32 v síti (mDNS). Dostupný na adrese http://hostname.local",
    tipNtp: "Časový server pro automatickou synchronizaci času.",
    tipTimezone: "Časové pásmo ve formátu POSIX pro správný výpočet místního času.",
    tipWeatherService: "Výběr poskytovatele meteorologických dat.",
    tipMqtt: "MQTT broker pro integraci do systémů chytré domácnosti, jako je Home Assistant.",
    tipMqttHA: "Automatická detekce systémem Home Assistant prostřednictvím MQTT Discovery.",
    tipRelayPin: "GPIO pin pro reléový modul. Musí být výstupní pin. Ponechte prázdné nebo -1 pro zakázání.",
    tipButtonPin: "GPIO pin pro fyzické tlačítko. Vstupní piny (34-39) vyžadují externí rezistor.",
    tipLedPin: "GPIO pin pro stavovou LED. Bliká při automatickém zavlažování, trvale svítí při ručním.",
    pumpAssigned: "přes",
    stopValvesOnPumpStop: "Zavřít ventily při zastavení čerpadla",
    stopValvesTip: "Pokud je aktivní, všechny ventily se uzavřou při ručním vypnutí příslušného čerpadla.",
    startPumpOnValveStart: "Zapnout čerpadlo s ventily",
    startPumpTip: "Pokud je aktivní, přiřazené čerpadlo se automaticky spustí při otevření ventilu.",
    timing: "Časování a zpoždění",
    pumpsAutoSwitched: "Čerpadla jsou spínána automaticky",
    emergencyActivated: "NOUZOVÉ ZASTAVENÍ Aktivováno",
    emergencyReleased: "NOUZOVÉ ZASTAVENÍ Uvolněno",
    actions: "Akce",
    originManual: "Ruční",
    originTimer: "Časovač",
    originTimetable: "Harmonogram",
    originWeb: "Web UI",
    originButton: "Fyzické tlačítko",
    originMqtt: "MQTT",
    scheduleAction: "Naplánovat",
    pleaseSelectChannel: "Vyberte prosím alespoň jeden kanál.",
    pleaseSelectTime: "Vyberte prosím čas.",
    appTitle: "Zahradní zavlažovací systém",
    emergencyBannerText: "NOUZOVÉ ZASTAVENÍ AKTIVNÍ! Všechny ventily a čerpadla jsou vypnuty.",
    total: "Celkem",
    step: "Krok",
    end: "Konec",
    activeSince: "Aktivní od",
    today: "Dnes",
    tomorrow: "Zítra",
    day: "Den",
    toggleAll: "Přepnout vše",
    noCircuits: "Žádné okruhy",
    logSubtitle: "Zavlažovací události ({count} událostí)",
    clearLog: "Vymazat historii",
    clearLogConfirmTitle: "Vymazat historii",
    clearLogConfirmText: "Opravdu chcete vymazat celou historii zavlažování? Tuto akci nelze vrátit zpět.",
    tipSchedule: "Harmonogram se spouští automaticky v povolené dny v zadaný čas.",
    emergencyAct: "Nouzový stav (Zap)",
    emergencyRel: "Nouzový stav (Vyp)",
    scheduled: "Naplánováno",
    timerScheduledText: "Časovač naplánován",
    addSchedule: "Přidat nový harmonogram",
    deleteSchedule: "Smazat harmonogram",
    scheduleTitle: "Harmonogram",
    days: "Dny",
    everyDay: "každý den",
    daily: "Denně",
    weekdays: "Po-Pá",
    weekend: "So-Ne",
    noDays: "Žádné dny",
    channelDelay: "Pauza mezi zónami (sek)",
    tipChannelDelay: "Čas v sekundách, po který systém pozastaví činnost mezi dvěma zónami.",
    seasonalAdjust: "Sezónní přizpůsobení (%)",
    tipSeasonalAdjust: "Procentuální násobitel pro dobu trvání všech zón (výchozí 100%).",
    pumpLeadTime: "Předstih čerpadla (sek)",
    tipPumpLeadTime: "Čerpadlo se spustí X sekund před otevřením ventilu pro natlakování potrubí.",
    pumpLagTime: "Doběh čerpadla (sek)",
    tipPumpLagTime: "Čerpadlo běží ještě X sekund po uzavření ventilu.",
    waterRestrictionsTitle: "Časová omezení",
    waterRestrictionEnable: "Povolit omezení při nedostatku vody",
    waterRestrictionBehavior: "Chování během aktivního zavlažování",
    tipWaterRestriction: "Blokuje automatické zavlažování v nejteplejších hodinách dne pro zamezení odparu a popálení rostlin.",
    waterRestrictionAbort: "Okamžitě přerušit aktivní cykly",
    waterRestrictionFinish: "Nechat dokončit aktivní cykly",
    waterRestrictionStartHour: "Začátek omezení",
    waterRestrictionEndHour: "Konec omezení",
    waterRestrictionTempThreshold: "Prahová teplota (°C)",
    waterRestrictionTempSource: "Zdroj teploty",
    waterRestrictionWarnManual: "Varování při ručním zavlažování",
    tipWaterRestrictionWarnManual: "Zobrazí potvrzovací varování při pokusu o ruční zavlažování během aktivních hodin omezení.",
    waterRestrictionWarnTitle: "Omezení vody aktivní!",
    waterRestrictionWarnManualMsg: "V současné době je aktivní omezení spotřeby vody (překročeny teplotní nebo časové limity). Chcete přesto spustit zavlažování ručně?",
    startAnyway: "Přesto spustit",
    tempSourceAuto: "Automaticky (Senzor se zálohou počasí)",
    tempSourceWeather: "Meteorologická služba",
    tempSourceSensor: "Místní senzor",
    serialTimestamps: "Časová razítka",
    serialAutoscroll: "Automatické posouvání",
    serialExport: "Exportovat výstup",
    serialClear: "Vymazat výstup",
    serialBack: "Zpět",
    serialConnecting: "Připojování ke konzoli...",
    serialConnected: "Sériová konzole připojena",
    serialDisconnected: "Konzole odpojena",
    serialOpenNewTab: "Otevřít na nové záložce",
    weatherEnabled: "Počasí povoleno",
    tipWeatherEnabled: "Stahuje data o počasí, zobrazuje na přehledu a používá v logice zavlažování.",
    weatherShowForecast: "Zobrazit předpověď počasí",
    tipWeatherShowForecast: "Zobrazí na přehledu kartu s teplotou, pravděpodobností deště a ikonou počasí.",
    weatherForecast: "Aktuální počasí a předpověď",
    rainRisk: "Pravděpodobnost deště",
    weatherModel: "Model počasí",
    tipWeatherModel: "Předpovědní model pro Open-Meteo. 'Auto' automaticky vybere nejvhodnější model.",
    precipitationProbabilityForecast: "Prahová pravděpodobnost deště (%)",
    tipPrecipitationProbabilityForecast: "Přeskočí zavlažování pouze v případě, že předpovídaná pravděpodobnost deště překročí tento práh.",
    considerForecastProbability: "Zohlednit pravděpodobnost deště",
    tipForecastProbability: "Přeskočí zavlažování pouze v případě, že i předpovídaná pravděpodobnost deště překročí práh.",
    sunsetTime: "Západ slunce",
    source: "Zdroj",
    sensor: "Senzor",
    selectFile: "Vybrat soubor...",
    w_clear: "Jasno",
    w_partly_cloudy: "Polojasno",
    w_cloudy: "Oblačno",
    w_fog: "Mlha",
    w_drizzle: "Mrholení",
    w_rain: "Déšť",
    w_snow: "Sníh",
    w_rain_showers: "Přeháňky",
    w_thunderstorm: "Bouřka",
    builtBy: "Vyvinuto",
    creditsLicense: "Licence GPLv3 · Open Source",
    creditsViewSource: "Zobrazit zdrojový kód na GitHubu",
    soilMin: "Hodnota pro sucho (Min)",
    soilMax: "Hodnota pro mokro (Max)",
    tipSoilMin: "Naměřená analogová hodnota v suché půdě (nebo na vzduchu). Vyšší hodnoty znamenají sušší půdu.",
    tipSoilMax: "Naměřená analogová hodnota ve velmi vlhké půdě (nebo ve vodě). Nižší hodnoty znamenají vlhčí půdu.",
    tipPowerPin: "Volitelný GPIO pin pro napájení senzoru. Ponechte prázdné (-1) při trvalém napájení.",
    offset: "Posun (Offset)",
    tempOffset: "Teplotní posun (°C)",
    humOffset: "Posun vlhkosti (%)",
    pressOffset: "Posun tlaku (hPa)",
    soilOffset: "Posun vlhkosti půdy (%)",
    rainOffset: "Posun srážek (%)",
    tipOffset: "Korekční hodnota přičtená nebo odečtená od naměřených hodnot.",
    calibrate: "Kalibrovat",
    calibTitle: "Kalibrace senzoru vlhkosti půdy",
    calibRawValue: "Aktuální surová hodnota ADC",
    calibMinWet: "Mokro (100% voda)",
    calibMaxDry: "Sucho (0% vzduch)",
    calibMoisturePreview: "Vypočtená vlhkost",
    calibReset: "Obnovit hodnoty",
    calibApplyWet: "Nastavit hodnotu pro mokro",
    calibApplyDry: "Nastavit hodnotu pro sucho",
    calibApplyBoth: "Uložit kalibraci",
    calibInstructions: "Průvodce kalibrací:",
    calibStep1: "Držte senzor na suchém vzduchu -> nechte ustálit hodnotu -> 'Nastavit aktuální hodnotu jako sucho'.",
    calibStep2: "Ponořte senzor do sklenice s vodou -> 'Nastavit aktuální hodnotu jako mokro'.",
    calibStep3: "Klikněte na 'Uložit kalibraci' pro uložení limitů přímo do ESP32.",
    calibAppliedSuccess: "Hodnoty kalibrace byly úspěšně uloženy!",
    calibInvalidPin: "Nejprve vyberte platný datový pin GPIO pro senzor.",
    powerConstant: "Trvalé napájení (bez napájecího pinu)",
    powerNotUsed: "Napájení: nezapojeno",
    setupNewWifi: "Nastavit novou Wi-Fi...",
    autoRebootEnabled: "Povolit denní restart",
    autoRebootHour: "Čas restartu",
    tipAutoReboot: "Restartuje ESP32 denně v nastavený čas pro prevenci fragmentace paměti RAM.",
    buttonLock: "Zámek tlačítek (fyzická tlačítka)",
    tipButtonLock: "Zablokuje fyzická tlačítka proti nechtěnému stisknutí. V nouzovém režimu stisknutí na 3 sekundy nouzový stav zruší.",
    statusLedEnabled: "Povolit stavovou LED",
    tipStatusLedEnabled: "Aktivuje globální stavovou LED pro zobrazení stavu systému (OTA, Wi-Fi, nouzový stav, zavlažování, puls).",
    statusLedPin: "Pin stavové LED (GPIO)",
    maxLogEntries: "Maximální počet záznamů protokolu",
    tipMaxLogEntries: "Maximální počet záznamů v protokolu k zobrazení/uložení (1-60).",
    appName: "Název aplikace",
    backupWarningTitle: "Tovární nastavení",
    backupWarningText: "Varování: Tímto se trvale smažou všechna nastavení. Chcete si před pokračováním stáhnout zálohu?",
    downloadBackup: "Stáhnout zálohu",
    proceedReset: "Obnovit",
    activeLevel: "Aktivní úroveň",
    tipActiveLevel: "Určuje aktivní úroveň pro déšť: Active-Low (0V při dešti) nebo Active-High (3.3V při dešti).",
    tipSensorType: "DHT11/22, SHT3x/4x (SHT30/31/35, SHT40/41/45), BME280: Teplota a vlhkost vzduchu.\\nSOIL_ANALOG/CAPACITIVE: Vlhkost půdy.\\nDS18B20: Teplota půdy.\\nRAIN_ANALOG/DIGITAL: Přímý déšť.",
    tipDataPin: "GPIO pin ESP32, ke kterému je připojeno datové vedení senzoru.",
    tipI2cAddress: "I2C adresa senzoru (např. 0x76 nebo 0x44). Pokud je prázdná (-1), použije se výchozí hodnota.",
    rainSensorThreshold: "Práh dešťového senzoru (%)",
    unknown: "Neznámý",
    inactive: "Neaktivní",
    scanning: "Vyhledávání sítí...",
    noNetworks: "Nebyly nalezeny žádné sítě",
    scanFailed: "Vyhledávání selhalo",
    pinmapLoadError: "Chyba při načítání mapy pinů",
    rr_POWERON_RESET: "Zapnutí napájení / Studený start",
    rr_SW_RESET: "Softwarový restart",
    rr_OWDT_RESET: "Reset Watchdog",
    rr_DEEPSLEEP_RESET: "Probuzení z hlubokého spánku",
    rr_SDIO_RESET: "Reset SDIO",
    rr_TG0WDT_SYS_RESET: "Reset systému Timer Group 0",
    rr_TG1WDT_SYS_RESET: "Reset systému Timer Group 1",
    rr_RTCWDT_SYS_RESET: "Reset systému RTC Watchdog",
    rr_INTRUSION_RESET: "Reset vniknutí",
    rr_TGWDT_CPU_RESET: "Reset procesoru Timer Group Watchdog",
    rr_SW_CPU_RESET: "Softwarový reset procesoru",
    rr_RTCWDT_CPU_RESET: "Reset procesoru RTC",
    rr_RTCWDT_BROWN_OUT_RESET: "Pokles napětí RTC (Brownout)",
    rr_RTCWDT_RTC_RESET: "Reset RTC",
    configDiffTitle: "Porovnání a kontrola konfigurace",
    configDiffSubtitle: "Před použitím zkontrolujte všechny změny a přiřazení pinů:",
    configDiffNoChanges: "Nebyly zjištěny žádné rozdíly oproti aktuální konfiguraci.",
    configDiffApply: "Použít konfiguraci a znovu načíst",
    pinConflictDetected: "ZJIŠTĚNY KRITICKÉ KONFLIKTY PINŮ",
    flashPinWarningText: "Používá interní piny SPI Flash (GPIO 6-11)! Může způsobit bootovací smyčky!",
    inputOnlyPinWarningText: "Vstupní piny (GPIO 34-39) nelze použít jako výstup pro relé ani LED!",
    duplicatePinWarningText: "GPIO pin je přiřazen vícekrát:",
    diffSection: "Sekce",
    diffParam: "Parametr",
    oldVal: "Aktuální",
    newVal: "Nová",
    sectionChanged: "Změny",
    invalidConfigFile: "Neplatný konfigurační soubor (neplatný formát JSON pro ESP32).",
    flowSensor: "Průtok",
    flowSensorLong: "Snímač průtoku a průtokoměr",
    flowRate: "Rychlost průtoku",
    todayVolume: "Dnes",
    sessionVolume: "Probíhající zavlažování",
    totalVolume: "Celkový objem",
    pulsesPerLiter: "Impulzy / litr (K-faktor)",
    tipPulsesPerLiter: "Kalibrační hodnota průtokoměru v impulzech na litr (např. 450 pro YF-S201).",
    minFlowThreshold: "Min. práh průtoku (L/min)",
    tipMinFlowThreshold: "Minimální rychlost průtoku pro registraci pohybu vody.",
    leakProtection: "Ochrana proti úniku a prasknutí potrubí",
    tipLeakProtection: "Aktivuje nouzové zastavení při zjištění průtoku vody bez aktivních ventilů (prasklé potrubí nebo únik).",
    leakNoDemandTimeout: "Časový limit úniku bez ventilu (sek)",
    tipLeakNoDemandTimeout: "Doba v sekundách, po kterou je tolerován průtok bez otevřených ventilů, než se aktivuje nouzové vypnutí.",
    dryRunProtection: "Ochrana čerpadla proti chodu na sucho",
    tipDryRunProtection: "Aktivuje nouzové zastavení, pokud čerpadlo běží bez průtoku vody (prázdná nádrž).",
    dryRunTimeout: "Časový limit chodu na sucho čerpadla (sek)",
    tipDryRunTimeout: "Doba v sekundách bez průtoku vody při běžícím čerpadle do ochranného vypnutí.",
    resetFlow: "Resetovat počítadla",
    resetFlowToday: "Resetovat dnes",
    resetFlowTotal: "Resetovat celkem",
    resetFlowTodayConfirm: "Chcete resetovat dnes zaznamenaný objem vody na 0?",
    resetFlowTotalConfirm: "Chcete resetovat celkový zaznamenaný objem vody na 0?",
    leakAlertUnintended: "ZJIŠTĚN ÚNIK: Průtok bez otevřených ventilů!",
    leakAlertDryRun: "CHOD NA SUCHO: Čerpadlo aktivní bez průtoku vody!",
    enableFlowLogic: "Povolit logiku průtoku",
    tipEnableFlowLogic: "Při aktivaci se použije následující logika průtokového senzoru.",
    synchronousWatering: "Synchronní zavlažování (paralelní režim)",
    tipSynchronousWatering: "Při aktivaci se všechny vybrané zóny otevřou současně a vypínají se individuálně podle své doby běhu. Při deaktivaci běží zóny postupně za sebou.",
    shtHeater: "Vyhřívání senzoru (odstranění kondenzace)",
    tipShtHeater: "Aktivuje interní vyhřívání SHT3x/4x (SHT30/31/35, SHT40/41/45) pro odpaření vlhkosti nebo kondenzované vody na membráně senzoru.",
    heatNow: "Vyhřát nyní",
    heating: "Vyhřívání...",
    cooling: "Chladnutí...",
    heaterDuration: "Doba vyhřívání",
    tipHeaterDuration: "Doba trvání vyhřívání v sekundách (doporučeno: 5-20s).",
    heaterAuto: "Automatické odmlžování",
    tipHeaterAuto: "Automaticky aktivuje vyhřívání podle plánu nebo při vysoké vlhkosti.",
    heaterMode: "Režim spouštění",
    tipHeaterMode: "Zvolte, zda se má vyhřívání spouštět podle plánu, podle prahu vlhkosti nebo obojím.",
    heaterModeSchedule: "Plán (pevný čas)",
    heaterModeThreshold: "Práh vlhkosti (> X%)",
    heaterModeBoth: "Obojí (plán i práh)",
    heaterTime: "Čas vyhřívání",
    tipHeaterTime: "Čas (HH:MM), kdy se v noci spustí vyhřívání k odstranění kondenzace.",
    heaterThreshold: "Práh vlhkosti (%)",
    tipHeaterThreshold: "Spustit vyhřívání, jakmile relativní vlhkost dosáhne nebo překročí tuto hodnotu.",
    heaterCooldown: "Doba blokování / Cooldown (min)",
    tipHeaterCooldown: "Minimální pauza mezi dvěma automatickými cykly vyhřívání.",
    heaterStarted: "Vyhřívání senzoru aktivováno",
    heaterFailed: "Vyhřívání se nepodařilo spustit",
    heaterSensorOffline: "Senzor nebyl nalezen nebo je offline",
    heaterCompleted: "Vyhřívání dokončeno, senzor chladne",
  }
};

let lang = localStorage.getItem('lang') || 'en';
function t(key) { return (T[lang] && T[lang][key]) || (T['en'] && T['en'][key]) || (T['de'] && T['de'][key]) || key; }
function setLanguage(l, saveToServer = false) {
  lang = l; localStorage.setItem('lang', l);
  if (statusData) statusData.language = l;
  if (settingsData) settingsData.language = l;
  window.lastStructureKey = ''; // Force full dashboard structure rebuild on language switch
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (T[lang] && T[lang][key]) {
      // Don't overwrite appTitle if we have a custom appName from backend
      if (key === 'appTitle' && statusData && statusData.appName && statusData.appName.trim() !== '') {
        return;
      }
      el.textContent = T[lang][key];
    }
  });
  if (T[lang] && T[lang].appTitle) {
    if (!(statusData && statusData.appName && statusData.appName.trim() !== '')) {
      document.title = T[lang].appTitle;
    }
  }
  if (currentSection === 'settings' && typeof renderSettings === 'function' && settingsData) {
    renderSettings();
  } else {
    renderCurrentSection();
  }
  updateSidebarControls();

  if (saveToServer) {
    apiPost('/api/settings', { language: l }).catch(() => { });
  }
}
// Init sidebar translation
document.addEventListener('DOMContentLoaded', () => setLanguage(lang));

// MARK: Theme
function getTheme() { return localStorage.getItem('theme') || 'system'; }
function setTheme(mode) {
  localStorage.setItem('theme', mode);
  let eff = mode;
  if (mode === 'system') eff = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', eff);
  updateThemeIcon();
}
function cycleTheme() { const o = ['dark', 'light', 'system']; setTheme(o[(o.indexOf(getTheme()) + 1) % 3]); }
function updateThemeIcon() {
  const b = document.getElementById('theme-btn'); if (!b) return;
  const m = getTheme(); b.innerHTML = ICONS['theme_' + m] || ICONS.theme_system;
  b.title = 'Theme: ' + ({ 'dark': 'Dark', 'light': 'Light', 'system': 'System' }[m] || 'System');
}
function toggleLangDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('lang-dropdown');
  if (dd) dd.classList.toggle('open');
}
function updateSidebarControls() {
  const currentFlag = ICONS['flag_' + lang] || '';
  const currentText = {
    'de': 'Deutsch',
    'en': 'English',
    'fr': 'Français',
    'es': 'Español',
    'it': 'Italiano',
    'nl': 'Nederlands',
    'da': 'Dansk',
    'pl': 'Polski',
    'pt': 'Português',
    'sv': 'Svenska',
    'no': 'Norsk',
    'cs': 'Čeština'
  }[lang] || lang;

  const triggerVal = document.querySelector('#lang-dropdown-trigger .selected-val');
  if (triggerVal) {
    triggerVal.innerHTML = `${currentFlag} <span>${currentText}</span>`;
  }

  document.querySelectorAll('.lang-dropdown-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-value') === lang);
  });

  const dd = document.getElementById('lang-dropdown');
  if (dd) dd.classList.remove('open');

  updateThemeIcon();
}
// Close language dropdown when clicking outside of it
document.addEventListener('click', (e) => {
  const dd = document.getElementById('lang-dropdown');
  if (dd && !dd.contains(e.target)) {
    dd.classList.remove('open');
  }
});
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
  if (getTheme() === 'system') setTheme('system');
});

// MARK: Tooltip
// Creates a hoverable tooltip with a ? icon
function tip(key) {
  const text = t(key).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  return `<span class="info-tip" tabindex="0" data-tooltip="${text}">${ICONS.help_circle}</span>`;
}

// State
let currentSection = 'dashboard';
let statusData = null;
let settingsData = {};
let statusInterval = null;
let statusFetchTime = 0;
window.liveTicker = null;

// MARK: API
async function api(url) {
  try { const r = await fetch(url); if (!r.ok) throw new Error(`HTTP ${r.status}`); return await r.json(); }
  catch (e) { toast(`${t('error')}: ${url} - ${e.message}`, 'error'); throw e; }
}
async function apiPost(url, data) {
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`); return await r.json();
  } catch (e) { toast(`${t('error')}: ${url} - ${e.message}`, 'error'); throw e; }
}

// MARK: Toast
function toast(msg, type = 'info', dur = 4000) {
  const c = document.getElementById('toasts'), el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${msg}</span><button class="close-toast" onclick="this.parentElement.remove()">×</button>`;
  c.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, dur);
}

// MARK: Clock
let espTimeOffset = 0;

async function syncClock() {
  try {
    const localEpoch = Math.floor(Date.now() / 1000);
    const d = await apiPost('/api/time', { epoch: localEpoch });
    const msg = (d && d.source === 'ntp') ? t('timeSyncedNtp') : t('timeSyncedManual');
    toast(msg, 'success');
    statusData = await api('/api/status');
    if (statusData && statusData.epoch) {
      espTimeOffset = statusData.epoch * 1000 - Date.now();
    }
    updateClock();
  } catch (e) {
    toast(t('error') + ': Time sync failed', 'error');
  }
}
window.syncClock = syncClock;

function updateClock() {
  const el = document.getElementById('clock');
  if (!el) return;

  let opts = { hour: '2-digit', minute: '2-digit', second: '2-digit' };

  if (statusData && statusData.timezone) {
    const tzMatch = TIMEZONES.find(t => t.value === statusData.timezone);
    if (tzMatch && tzMatch.iana) {
      opts.timeZone = tzMatch.iana;
    }
  }

  const espTime = new Date(Date.now() + espTimeOffset);
  const isUnset = espTime.getFullYear() < 2025;

  try {
    const timeStr = espTime.toLocaleTimeString('de-DE', opts);
    let html = `<span style="font-size:0.75rem">${t('espTime')}</span><br>`;
    if (isUnset) {
      const icon = ICONS.status_warning_color.replace('width="2em" height="2em"', 'width="1.2em" height="1.2em"');
      html += `<div style="display:flex; align-items:center; justify-content:center; gap:6px; color:var(--danger);" title="${t('syncTimeTip')}">${icon} <b>${timeStr}</b></div>`;
    } else {
      html += `<b style="font-size:1rem;">${timeStr}</b>`;
    }
    el.innerHTML = html;
  } catch (e) {
    // Fallback if browser doesn't support the timezone
    const timeStr = espTime.toLocaleTimeString('de-DE');
    let html = `<span style="font-size:0.75rem">${t('espTime')}</span><br>`;
    if (isUnset) {
      const icon = ICONS.status_warning_color.replace('width="2em" height="2em"', 'width="1.2em" height="1.2em"');
      html += `<div style="display:flex; align-items:center; justify-content:center; gap:6px; color:var(--danger);" title="${t('syncTimeTip')}">${icon} <b>${timeStr}</b></div>`;
    } else {
      html += `<b style="font-size:1rem;">${timeStr}</b>`;
    }
    el.innerHTML = html;
  }
}

// MARK: Sidebar
function toggleSidebar() { document.querySelector('.sidebar').classList.toggle('open'); document.querySelector('.sidebar-overlay').classList.toggle('show'); document.body.classList.toggle('sidebar-open'); }
function closeSidebar() { document.querySelector('.sidebar').classList.remove('open'); document.querySelector('.sidebar-overlay').classList.remove('show'); document.body.classList.remove('sidebar-open'); }

// MARK: Sections
function showSection(name) {
  currentSection = name;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById('section-' + name); if (sec) sec.classList.add('active');
  document.querySelectorAll('.sidebar nav a').forEach(a => a.classList.toggle('active', a.dataset.section === name));

  const link = document.querySelector(`.sidebar nav a[data-section="${name}"]`);
  if (link) {
    const iconEl = document.getElementById('mobile-navbar-icon');
    const textEl = document.getElementById('mobile-navbar-text');
    if (iconEl && textEl) {
      iconEl.innerHTML = link.querySelector('.icon').innerHTML;
      textEl.setAttribute('data-t', name);
      textEl.textContent = t(name);
    }
  }

  closeSidebar();
  loadSectionData(name);
}
function loadSectionData(name) {
  switch (name) {
    case 'dashboard': loadDashboard(); break;
    case 'timer': loadTimer(); break;
    case 'schedule': loadSchedule(); break;
    case 'settings': loadSettings(); break;
    case 'log': loadLog(); break;
    case 'system': loadSystem(); break;
    case 'serial': renderSerial(); break;
  }
}
function renderCurrentSection() { loadSectionData(currentSection); }

// MARK: Dashboard
let titleInitialized = false;

async function loadDashboard() {
  try {
    statusData = await api('/api/status');
    statusFetchTime = Date.now();
    if (statusData && statusData.epoch) {
      espTimeOffset = statusData.epoch * 1000 - Date.now();
    }
    updateEmergencyBanner(statusData.emergencyActive);

    if (!localStorage.getItem('lang') && statusData.language && statusData.language !== lang) {
      setLanguage(statusData.language, false);
    }

    if (!titleInitialized) {
      const customName = (statusData.appName && statusData.appName.trim() !== '') ? statusData.appName : t('appTitle');
      document.title = customName;
      const appTitleEl = document.querySelector('span[data-t="appTitle"]');
      if (appTitleEl) appTitleEl.textContent = customName;
      titleInitialized = true;
    }

    renderDashboard();
  } catch (e) { }
}

function updateLiveBanner() {
  const el = document.getElementById('watering-live-banner');
  if (!el || !statusData) return;

  // Only update if current section is dashboard to avoid redundant updates when hidden
  if (currentSection !== 'dashboard') return;

  const s = statusData;
  const anyManual = s.channels.some(ch => ch.active && ch.startMs > 0);
  const seqActive = s.watering && s.watering.active;
  if (!seqActive && !anyManual) {
    if (el.dataset.state !== 'none') {
      el.innerHTML = '';
      el.dataset.state = 'none';
    }
    return;
  }

  const nowServerMs = (s.serverMillis || 0) + (Date.now() - statusFetchTime);

  if (seqActive) {
    const w = s.watering;
    const isParallel = !!w.isParallel;
    let seqTimeStr = '';
    if (w.startMs > 0) {
      const elapsedTotal = Math.max(0, Math.floor((nowServerMs - w.startMs) / 1000));
      const m = Math.floor(elapsedTotal / 60);
      const sec = String(elapsedTotal % 60).padStart(2, '0');
      seqTimeStr = ' (' + (t('total') || 'Total') + ': ' + m + ':' + sec + ')';
    }
    let chTimeStr = '';
    let seqEndTimeStr = w.endTime || '--:--';

    let elapsedCh = 0;
    let chFound = false;
    if (!isParallel) {
      const activeCh = s.channels.find(ch => ch.name === w.currentChannel && ch.active);
      if (activeCh && activeCh.startMs > 0) {
        elapsedCh = Math.max(0, Math.floor((nowServerMs - activeCh.startMs) / 1000));
        chFound = true;
      }
    } else {
      if (w.startMs > 0) {
        elapsedCh = Math.max(0, Math.floor((nowServerMs - w.startMs) / 1000));
        chFound = true;
      }
    }

    if (chFound) {
      const mCh = Math.floor(elapsedCh / 60);
      const secCh = String(elapsedCh % 60).padStart(2, '0');
      let remStr = '';
      if (w.duration) {
        const remSec = Math.max(0, (w.duration * 60) - elapsedCh);
        const rM = Math.floor(remSec / 60);
        const rS = String(remSec % 60).padStart(2, '0');
        remStr = ` <span style="font-size:0.85em; opacity:0.8">(-${rM}:${rS})</span>`;

        const endDate = new Date(Date.now() + remSec * 1000);
        let eh = endDate.getHours();
        let em = endDate.getMinutes();
        let es = endDate.getSeconds();
        if (es >= 30) { em++; if (em >= 60) { em = 0; eh = (eh + 1) % 24; } }
        seqEndTimeStr = `${String(eh).padStart(2, '0')}:${String(em).padStart(2, '0')}`;
      }
      chTimeStr = ' <span style="color:var(--accent);font-weight:600">' + mCh + ':' + secCh + remStr + '</span>';
    }

    if (el.dataset.state !== 'sequence') {
      el.innerHTML = '<div class="card" style="border-color:var(--accent); background:rgba(33,150,243,0.05); margin-bottom:16px;">' +
        '<div class="card-title" style="display:flex; justify-content:space-between; align-items:center;">' +
        '<div style="display:inline-flex; align-items:center; gap:6px;">' + ICONS.ind_rain_risk + ' ' + (t('wateringActive') || 'Watering active') + ' <span id="seq-total-time" style="font-size:0.85em;font-weight:normal"></span></div>' +
        '<button class="btn btn-danger" style="padding:8px 16px; font-weight:bold; font-size:1rem;" onclick="stopTimer()">' + ICONS.act_stop + ' ' + (t('stop') || 'Stop') + '</button></div>' +
        '<div id="seq-details" style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary)"></div></div>';
      el.dataset.state = 'sequence';
    }

    const totalTimeEl = document.getElementById('seq-total-time');
    if (totalTimeEl) totalTimeEl.textContent = seqTimeStr;
    const detailsEl = document.getElementById('seq-details');
    if (detailsEl) {
      const isMultiStep = !isParallel && (w.totalSteps > 1);
      const stepPart = isMultiStep ? (' · ' + (t('step') || 'Step') + ' ' + (w.step || 0) + '/' + (w.totalSteps || 0)) : '';
      const endLabel = isMultiStep ? ((t('end') || 'End') + ' (' + (t('step') || 'Step') + ')') : (t('end') || 'End');
      detailsEl.innerHTML = (w.currentChannel || '-') + chTimeStr + stepPart + ' · ' +
        endLabel + ': ' + seqEndTimeStr + ' · ' + (t('origin' + w.origin) || w.origin || '');
    }
  } else {
    let anyOrigin = '';
    s.channels.forEach(ch => {
      if (ch.active && ch.origin) anyOrigin = ch.origin;
    });
    let originText = formatLogOrigin(anyOrigin);
    if (el.dataset.state !== 'manual' || el.dataset.origin !== anyOrigin) {
      el.innerHTML = '<div class="card" style="border-color:var(--accent); background:rgba(33,150,243,0.05); margin-bottom:16px;">' +
        '<div class="card-title" style="display:flex; justify-content:space-between; align-items:center;">' +
        '<div style="display:inline-flex; align-items:center; gap:6px;">' + ICONS.ind_rain_risk + ' <span>' + originText + '</span></div>' +
        '<button class="btn btn-danger" style="padding:8px 16px; font-weight:bold; font-size:1rem;" onclick="stopTimer()">' + ICONS.act_stop + ' ' + (t('stop') || 'Stop') + '</button></div>' +
        '<div id="manual-details"></div></div>';
      el.dataset.state = 'manual';
      el.dataset.origin = anyOrigin;
    }

    let manualHtml = '';
    s.channels.forEach(ch => {
      if (ch.active && ch.startMs > 0) {
        const elapsed = Math.max(0, Math.floor((nowServerMs - ch.startMs) / 1000));
        const m = Math.floor(elapsed / 60);
        const sec = String(elapsed % 60).padStart(2, '0');
        const chBadge = ch.origin ? (' ' + formatLogOriginBadge(ch.origin)) : '';
        manualHtml += '<div style="margin-top:8px;font-size:0.9rem;color:var(--text-secondary);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span>' + ch.name + '</span>' + chBadge + ' · ' + (t('activeSince') || 'active since') + ' <span style="color:var(--accent);font-weight:600">' + m + ':' + sec + '</span></div>';
      }
    });
    const detailsEl = document.getElementById('manual-details');
    if (detailsEl) detailsEl.innerHTML = manualHtml;
  }
}

// MARK: Live Ticker
function startLiveTicker() {
  if (window.liveTicker) clearInterval(window.liveTicker);
  window.liveTicker = setInterval(updateLiveBanner, 1000);
  updateLiveBanner(); // call immediately
}

// MARK: Emergency Banner
function updateEmergencyBanner(active) {
  const b = document.getElementById('emergency-banner'); if (b) b.classList.toggle('show', !!active);
  document.body.classList.toggle('emergency-active', !!active);
}

// MARK: Weather
function getWeatherConditionText(channel, code) {
  if (channel === 'openweather') {
    if (code >= 200 && code < 300) return t('w_thunderstorm');
    if (code >= 300 && code < 400) return t('w_drizzle');
    if (code >= 500 && code < 600) return t('w_rain');
    if (code >= 600 && code < 700) return t('w_snow');
    if (code >= 700 && code < 800) return t('w_fog');
    if (code === 800) return t('w_clear');
    if (code === 801 || code === 802) return t('w_partly_cloudy');
    if (code >= 803) return t('w_cloudy');
    return t('unknown');
  } else if (channel === 'open-meteo') {
    if (code === 0) return t('w_clear');
    if (code >= 1 && code <= 3) return t('w_partly_cloudy');
    if (code === 45 || code === 48) return t('w_fog');
    if (code >= 51 && code <= 55) return t('w_drizzle');
    if (code >= 61 && code <= 65) return t('w_rain');
    if (code >= 71 && code <= 77) return t('w_snow');
    if (code >= 80 && code <= 82) return t('w_rain_showers');
    if (code >= 95 && code <= 99) return t('w_thunderstorm');
    return t('unknown');
  } else if (channel === 'weatherapi') {
    if (code === 1000) return t('w_clear');
    if (code === 1003) return t('w_partly_cloudy');
    if (code === 1006 || code === 1009) return t('w_cloudy');
    if (code === 1030 || code === 1135 || code === 1147) return t('w_fog');
    if (code === 1087 || (code >= 1273 && code <= 1282)) return t('w_thunderstorm');
    if (code === 1072 || (code >= 1150 && code <= 1171)) return t('w_drizzle');
    if (code === 1204 || code === 1207 || code === 1249 || code === 1252 || code === 1069) return t('w_rain');
    if (code === 1237 || (code >= 1261 && code <= 1264)) return t('w_snow');
    if ((code >= 1210 && code <= 1225) || code === 1114 || code === 1117 || code === 1066 || (code >= 1255 && code <= 1258)) return t('w_snow');
    if (code >= 1240 && code <= 1246) return t('w_rain_showers');
    if (code >= 1063 && code <= 1201) return t('w_rain');
    return t('unknown');
  }
  return t('unknown');
}

function renderDashboard() {
  const el = document.getElementById('section-dashboard');
  if (!el || !statusData) return;
  const s = statusData;

  const hasSoilMoisture = (s.weatherSoilM0_7 !== undefined && s.weatherSoilM0_7 !== null && s.weatherSoilM0_7 >= 0);
  const hasSoilTemp = (s.weatherSoilT0_7 !== undefined && s.weatherSoilT0_7 !== null && s.weatherSoilT0_7 > -900);

  // Compute a structure key to detect layout or language changes
  const structureKey = [
    lang,
    s.hasTemperature,
    s.hasHumidity,
    s.hasSoilMoisture,
    !!(s.mentionSunset && s.sunsetTime && s.sunsetTime > 0),
    s.weatherEnabled,
    !!(s.weatherEnabled && s.durationPast > 0),
    !!(s.weatherEnabled && s.durationForecast > 0),
    !!(s.weatherEnabled && s.weatherShowForecast),
    !!(s.timer && s.timer.timeEnabled && s.timer.time),
    s.timetable && s.timetable.length > 0,
    s.waterRestrictionEnabled || (settingsData.automation && settingsData.automation.waterRestrictionEnabled),
    s.channels ? s.channels.length : 0,
    !!(s.flow && s.flow.enabled),
    s.flow ? s.flow.leakAlert : 0,
    hasSoilMoisture,
    hasSoilTemp
  ].join('|');

  // Helpers for forecast condition, icon, min/max, etc.
  let code = s.weatherCode !== undefined ? s.weatherCode : -1;
  let channel = s.weatherChannel || 'openweather';
  let isInitialized = (code !== -1);
  let isNight = false;
  if (s.time !== undefined && s.sunsetTime !== undefined && s.sunsetTime > 0) {
    const sunrise = 600;
    isNight = (s.time > s.sunsetTime || s.time < sunrise);
  }
  let icon = ICONS.w_unknown;
  if (isInitialized) {
    let baseIcon = ICONS.w_unknown;
    if (channel === 'openweather') {
      if (code >= 200 && code < 300) {
        if ((code >= 200 && code <= 202) || (code >= 230 && code <= 232)) baseIcon = ICONS.w_thunderstorm_rain;
        else baseIcon = ICONS.w_thunderstorm;
      }
      else if (code >= 300 && code < 600) baseIcon = ICONS.w_rain;
      else if (code >= 600 && code < 700) {
        if (code >= 611 && code <= 616) baseIcon = ICONS.w_sleet;
        else baseIcon = ICONS.w_snow;
      }
      else if (code >= 700 && code < 800) baseIcon = ICONS.w_fog;
      else if (code === 800) baseIcon = ICONS.w_clear;
      else if (code > 800) baseIcon = ICONS.w_cloudy;
    } else if (channel === 'open-meteo') {
      if (code === 0) baseIcon = ICONS.w_clear;
      else if (code >= 1 && code <= 3) baseIcon = ICONS.w_partly_cloudy;
      else if (code === 45 || code == 48) baseIcon = ICONS.w_fog;
      else if (code >= 51 && code <= 55) baseIcon = ICONS.w_drizzle;
      else if (code >= 61 && code <= 65) baseIcon = ICONS.w_rain;
      else if (code === 68 || code === 69 || code === 83 || code === 84) baseIcon = ICONS.w_sleet;
      else if (code >= 71 && code <= 77) baseIcon = ICONS.w_snow;
      else if (code >= 80 && code <= 82) baseIcon = ICONS.w_rain_showers;
      else if (code >= 95 && code <= 99) {
        if (code === 96 || code === 99) baseIcon = ICONS.w_hail;
        else baseIcon = ICONS.w_thunderstorm;
      }
    } else if (channel === 'weatherapi') {
      if (code === 1000) baseIcon = ICONS.w_clear;
      else if (code === 1003) baseIcon = ICONS.w_partly_cloudy;
      else if (code === 1006 || code === 1009) baseIcon = ICONS.w_cloudy;
      else if (code === 1030 || code === 1135 || code === 1147) baseIcon = ICONS.w_fog;
      else if (code === 1204 || code === 1207 || code === 1249 || code === 1252 || code === 1069) baseIcon = ICONS.w_sleet;
      else if (code === 1237 || (code >= 1261 && code <= 1264)) baseIcon = ICONS.w_hail;
      else if (code === 1072 || (code >= 1150 && code <= 1171)) baseIcon = ICONS.w_drizzle;
      else if (code >= 1063 && code <= 1201) baseIcon = ICONS.w_rain;
      else if ((code >= 1210 && code <= 1225) || code === 1114 || code === 1117 || code === 1066 || (code >= 1255 && code <= 1258)) baseIcon = ICONS.w_snow;
      else if (code >= 1240 && code <= 1246) baseIcon = ICONS.w_rain_showers;
      else if (code >= 1273 && code <= 1282 || code === 1087) {
        if (code === 1273 || code === 1276) baseIcon = ICONS.w_thunderstorm_rain;
        else baseIcon = ICONS.w_thunderstorm;
      }
    }

    if (isNight) {
      if (baseIcon === ICONS.w_clear) icon = ICONS.w_clear_night;
      else if (baseIcon === ICONS.w_partly_cloudy) icon = ICONS.w_partly_cloudy_night;
      else if (baseIcon === ICONS.w_rain_showers) icon = ICONS.w_rain_showers_night;
      else icon = baseIcon;
    } else {
      icon = baseIcon;
    }
  }

  let tempVal = '--';
  if (isInitialized && s.weatherTemp !== undefined) {
    tempVal = s.weatherTemp.toFixed(1) + ' °C';
    if (s.weatherTempMin !== undefined && s.weatherTempMax !== undefined && (s.weatherTempMin !== 0 || s.weatherTempMax !== 0)) {
      tempVal += ` (Min: ${s.weatherTempMin.toFixed(1)} °C / Max: ${s.weatherTempMax.toFixed(1)} °C)`;
    }
  }

  let precipVal = '--';
  if (isInitialized && s.weatherPrecipProbMax !== undefined && s.weatherPrecipProbMax >= 0) {
    if (s.weatherPrecipProbMin !== undefined && s.weatherPrecipProbMin >= 0 && s.weatherPrecipProbMin !== s.weatherPrecipProbMax) {
      precipVal = `${s.weatherPrecipProbMin}% - ${s.weatherPrecipProbMax}%`;
    } else {
      precipVal = `${s.weatherPrecipProbMax}%`;
    }
  }

  let textVal = t('unknown');
  if (isInitialized) {
    textVal = getWeatherConditionText(channel, code);
    if ((textVal === t('unknown') || !textVal) && s.weatherText) {
      textVal = s.weatherText;
    }
  }

  let sunsetStr = '--:--';
  if (s.sunsetTime && s.sunsetTime > 0) {
    const h = Math.floor(s.sunsetTime / 100);
    const m = s.sunsetTime % 100;
    sunsetStr = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  let updatedTimeStr = '--:--';
  if (s.lastWeatherUpdate) {
    const d = new Date(s.lastWeatherUpdate * 1000);
    updatedTimeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  let humVal = '--';
  if (isInitialized && s.weatherHum !== undefined) {
    humVal = s.weatherHum + '%';
  }

  let windVal = '--';
  if (isInitialized && s.weatherWind !== undefined) {
    windVal = s.weatherWind.toFixed(1) + ' km/h';
  }

  let soilMoistureSimStr = '--';
  if (isInitialized && s.weatherSoilM0_7 !== undefined) {
    soilMoistureSimStr = `7cm: ${Math.round(s.weatherSoilM0_7 * 100)}% | 28cm: ${Math.round(s.weatherSoilM7_28 * 100)}% | 100cm: ${Math.round(s.weatherSoilM28_100 * 100)}%`;
  }

  let soilTempSimStr = '--';
  if (isInitialized && s.weatherSoilT0_7 !== undefined) {
    soilTempSimStr = `7cm: ${s.weatherSoilT0_7.toFixed(1)}°C | 28cm: ${s.weatherSoilT7_28.toFixed(1)}°C | 100cm: ${s.weatherSoilT28_100.toFixed(1)}°C`;
  }

  let sourceText = '';
  const model = s.weatherModel || 'best_match';
  if (channel === 'open-meteo') {
    const modelLabel = model === 'best_match' ? 'Auto' : model;
    sourceText = `Open-Meteo (${modelLabel})`;
  } else if (channel === 'openweather') {
    sourceText = `OpenWeatherMap`;
  } else if (channel === 'weatherapi') {
    sourceText = `WeatherAPI`;
  } else {
    sourceText = channel;
  }

  const autoOn = !!s.automaticMode;
  const seasonalVal = s.seasonalAdjust || 100;

  const a = settingsData.automation || {};
  const wrEnabled = s.waterRestrictionEnabled || a.waterRestrictionEnabled;
  const wrActive = statusData && statusData.waterRestrictionActive;
  const wrStartTime = a.waterRestrictionStartTime !== undefined ? a.waterRestrictionStartTime : 1100;
  const wrEndTime = a.waterRestrictionEndTime !== undefined ? a.waterRestrictionEndTime : 1700;
  const wrMinT = a.waterRestrictionTempThreshold !== undefined ? a.waterRestrictionTempThreshold : 27.0;
  const wrInfoText = `(${formatHHMM(wrStartTime)} - ${formatHHMM(wrEndTime)}, &ge; ${wrMinT}&deg;C)`;

  // MARK: Calculate next schedule day details
  let nextDay = null;
  if (s.timetable && s.timetable.length > 0 && s.automaticMode) {
    const dayLabelsShort = [t('mon') || 'Mon', t('tue') || 'Tue', t('wed') || 'Wed', t('thu') || 'Thu', t('fri') || 'Fri', t('sat') || 'Sat', t('sun') || 'Sun'];
    const dayLabelsFull = [t('monday') || 'Monday', t('tuesday') || 'Tuesday', t('wednesday') || 'Wednesday', t('thursday') || 'Thursday', t('friday') || 'Friday', t('saturday') || 'Saturday', t('sunday') || 'Sunday'];
    const useFull = window.innerWidth > 600;
    const dayLabels = useFull ? dayLabelsFull : dayLabelsShort;

    const now = new Date();
    const today = now.getDay();
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();
    const currentHHMM = currentHour * 100 + currentMin;

    const todayIdx = (today + 6) % 7;
    let minOffset = 999;
    let minTime = 9999;

    for (let d = 0; d < 7; d++) {
      const checkDayIdx = (todayIdx + d) % 7;
      for (let sIdx = 0; sIdx < s.timetable.length; sIdx++) {
        const sch = s.timetable[sIdx];
        if (!sch.enabled) continue;
        if (!sch.activeDays || !sch.activeDays[checkDayIdx]) continue;

        let schedTimeStr = sch.onTime || "00:00";
        if (schedTimeStr === "--:--" || schedTimeStr === "-1") continue;
        let schedHH = parseInt(schedTimeStr.split(':')[0]) || 0;
        let schedMM = parseInt(schedTimeStr.split(':')[1]) || 0;
        let schedHHMM = schedHH * 100 + schedMM;

        if (d === 0 && currentHHMM >= schedHHMM) {
          continue; // Time has passed today
        }

        if (d < minOffset || (d === minOffset && schedHHMM < minTime)) {
          minOffset = d;
          minTime = schedHHMM;
          nextDay = { ...sch, label: dayLabels[checkDayIdx], offset: d, onTime: schedTimeStr };
        }
      }
      if (nextDay && nextDay.offset === d) break;
    }
  }

  // MARK: Assemble Schedule Table HTML
  let schedContent = `<div class="log-empty">${t('noSchedule') || 'No active schedules'}</div>`;
  if (s.timetable && s.timetable.length > 0) {
    let configuredSchedules = s.timetable.filter(day => (day.onTime !== -1 && day.onTime !== '' && day.onTime !== '--:--'));
    if (configuredSchedules.length > 0) {
      let rows = '';
      configuredSchedules.forEach(day => {
        const en = day.enabled;
        const statusDot = en ? ICONS.status_enabled : ICONS.status_disabled;
        let durs = [];
        s.channels.forEach((ch, ci) => {
          if (ch.type !== 1) durs.push((day.durations && day.durations[ci]) || 0);
        });
        let dursStr = durs.length > 0 ? durs.join(' / ') + ' ' + (t('min') || 'min') : '—';

        let daysStr = [];
        const shortDays = [t('mon') || 'Mon', t('tue') || 'Tue', t('wed') || 'Wed', t('thu') || 'Thu', t('fri') || 'Fri', t('sat') || 'Sat', t('sun') || 'Sun'];
        if (day.activeDays) {
          day.activeDays.forEach((active, idx) => { if (active) daysStr.push(shortDays[idx]); });
        }
        let daysText = daysStr.length === 7 ? (t('everyDay') || 'Daily') : daysStr.join(', ');

        rows += `<tr style="opacity:${en ? 1 : 0.5}">
          <td><span class="status-flex">${statusDot}<span>${daysText || '—'}</span></span></td>
          <td>${day.onTime || '--:--'}</td>
          <td>${dursStr}</td>
        </tr>`;
      });
      schedContent = `<table style="width:100%;font-size:0.85rem">
          <tr style="color:var(--text-muted);text-align:left">
            <th>${t('day') || 'Day'}</th><th>${t('time') || 'Time'}</th><th>${t('duration') || 'Duration'}</th>
          </tr>${rows}</table>`;
    }
  }

  // MARK: Assemble Recent Log Table HTML
  let logContent = `<div class="log-empty" style="display:flex; flex-direction:column; align-items:center; gap:8px; justify-content:center;">${ICONS.empty_log} <span>${t('noLogEntries')}</span></div>`;
  if (s.recentLog && s.recentLog.length > 0) {
    let rows = '';
    s.recentLog.forEach(e => {
      let originBadge = formatLogOriginBadge(e.origin);

      let channelName = e.channel;
      if (channelName === 'EMERGENCY_ACT') channelName = t('emergencyAct');
      else if (channelName === 'EMERGENCY_REL') channelName = t('emergencyRel');

      let durationStr = `${e.duration} ${t('min')}`;
      if (e.channel === 'EMERGENCY_ACT' || e.channel === 'EMERGENCY_REL') {
        durationStr = '—';
      }
      rows += `<tr><td>${e.start}</td><td>${channelName}</td><td>${durationStr}</td><td>${originBadge}</td></tr>`;
    });
    logContent = `<table style="width:100%;font-size:0.85rem">
        <tr style="color:var(--text-muted);text-align:left">
          <th>${t('logStart')}</th><th>${t('logChannel')}</th><th>${t('logDuration')}</th><th>${t('logOrigin')}</th>
        </tr>${rows}</table>`;
  }

  // Check if we should do a full layout update
  if (window.lastStructureKey !== structureKey || el.innerHTML.trim() === '') {
    // FULL RENDER PATH (Layout creation)
    let sensorHtml = '';
    let weatherForecastHtml = '';
    if (s.hasTemperature) sensorHtml += statCard('sensor-temp', t('temperature'), s.temperature.toFixed(1), ' °C', s.tempSensorName ? `${t('sensor')}: ${s.tempSensorName}` : '');
    if (s.hasHumidity) sensorHtml += statCard('sensor-hum', t('humidity'), s.humidity.toFixed(0), ' %', s.humSensorName ? `${t('sensor')}: ${s.humSensorName}` : '');
    if (s.hasSoilMoisture) sensorHtml += statCard('sensor-soil', t('soilMoisture'), s.soilMoisture, ' %', s.soilSensorName ? `${t('sensor')}: ${s.soilSensorName}` : '');

    if (s.mentionSunset && s.sunsetTime && s.sunsetTime > 0) {
      sensorHtml += statCard('sensor-sunset', `${ICONS.ind_sunset} ${t('sunsetTime')}`, sunsetStr, '', `${t('source')}: Open-Meteo`);
    }

    if (s.weatherEnabled) {
      if (s.durationPast > 0) {
        const val = (s.weatherError || s.rain === undefined) ? t('noWeatherData') : s.rain.toFixed(1);
        const unit = (s.weatherError || s.rain === undefined) ? '' : ' mm';
        sensorHtml += statCard('sensor-rain-past', t('rainPast') + ` (${s.durationPast}h)`, val, unit, `${t('source')}: Open-Meteo`);
      }
      if (s.durationForecast > 0) {
        const val = (s.weatherError || s.rainForecast === undefined) ? t('noWeatherData') : s.rainForecast.toFixed(1);
        const unit = (s.weatherError || s.rainForecast === undefined) ? '' : ' mm';
        sensorHtml += statCard('sensor-rain-forecast', t('rainForecast') + ` (${s.durationForecast}h)`, val, unit, `${t('source')}: Open-Meteo`);
      }

      if (s.weatherShowForecast) {
        weatherForecastHtml = `
          <div class="card" id="weather-card" style="max-width:100%; margin-bottom:24px; padding:16px; display:flex; flex-direction:column; gap:12px;">
            <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:1px; color:var(--text-muted); font-weight:600; display:flex; justify-content:space-between; align-items:center;">
              <span>${t('weatherForecast')}</span>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="weather-error-indicator" style="color:var(--warning); font-size:0.75rem; font-weight:normal; text-transform:none; display:flex; align-items:center; gap:4px;">
                  ${s.weatherError ? `${ICONS.status_warning} ${t('error')}` : ''}
                </span>
                <button onclick="refreshWeather(this)" style="background:none; border:none; color:var(--text-muted); font-size:1rem; cursor:pointer; padding:4px; display:flex; align-items:center; justify-content:center; border-radius:50%; width:24px; height:24px; transition:background 0.2s, color 0.2s; outline:none;" onmouseover="this.style.background='rgba(255,255,255,0.08)'; this.style.color='var(--text-primary)'" onmouseout="this.style.background='none'; this.style.color='var(--text-muted)'" title="${t('refreshWeather')}">
                  <span class="spin-icon" style="display:inline-block; line-height:0;">${ICONS.act_refresh}</span>
                </button>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:20px;">
              <div class="weather-icon-val" style="font-size:3.5rem; display:flex; align-items:center; justify-content:center; width:72px; height:72px; flex-shrink:0;" data-condition="${code}_${isNight}">${icon}</div>
              <div style="flex:1; min-width:0;">
                <div class="weather-text-val" style="font-size:1.25rem; font-weight:700; color:var(--text-primary);">${textVal}</div>
                <div class="weather-details-grid" style="font-size:0.85rem; color:var(--text-secondary); margin-top:8px;">
                  ${precipVal !== '--' ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_rain_risk} <span>${t('rainRisk')}: <b class="weather-precip-val">${precipVal}</b></span></span>` : ''}
                  ${tempVal !== '--' ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_temp_celsius} <span>${t('temperature')}: <b class="weather-temp-val">${tempVal}</b></span></span>` : ''}
                  ${humVal !== '--' ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_humidity} <span>${t('humidity')}: <b class="weather-hum-val">${humVal}</b></span></span>` : ''}
                  ${windVal !== '--' ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_wind} <span>${t('windSpeed')}: <b class="weather-wind-val">${windVal}</b></span></span>` : ''}
                  ${hasSoilMoisture ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_soil_moisture} <span>${t('soilMoistureSim')}: <b class="weather-soil-moisture-sim">${soilMoistureSimStr}</b></span></span>` : ''}
                  ${hasSoilTemp ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_soil_temp} <span>${t('soilTempSim')}: <b class="weather-soil-temp-sim">${soilTempSimStr}</b></span></span>` : ''}
                  ${sunsetStr !== '--:--' ? `<span class="weather-detail-item" style="display:inline-flex; align-items:center; gap:8px;">${ICONS.ind_sunset} <span>${t('sunsetTime')}: <b class="weather-sunset-val">${sunsetStr}</b></span></span>` : ''}
                </div>
                <div class="weather-source-val" style="font-size:0.7rem; color:var(--text-muted); margin-top:8px; font-style:italic;">
                  ${t('source')}: ${sourceText} | ${t('lastWeatherUpdate')}: <span class="weather-updated-val">${updatedTimeStr}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }

    let timerCard = '';
    if (s.timer && s.timer.timeEnabled && s.timer.time) {
      timerCard = `<div class="stat-card" id="sensor-timer">
        <div class="stat-label">Timer (${t('scheduled') || 'Scheduled'})</div>
        <div class="stat-value" style="font-size:1.2rem;color:var(--accent)"><span class="val-text">${s.timer.time}</span></div>
      </div>`;
    }

    let nextCard = '';
    if (s.timetable && s.timetable.length > 0) {
      if (!s.automaticMode) {
        nextCard = `<div class="stat-card" id="card-next-schedule">
          <div class="stat-label">${t('nextSchedule') || 'Next schedule'}</div>
          <div class="stat-value" style="font-size:1rem;color:var(--text-muted)"><span class="val-text">${t('disabled') || 'Disabled'}</span></div>
        </div>`;
      } else {
        if (nextDay) {
          const when = nextDay.offset === 0 ? (t('today') || 'Today') : nextDay.offset === 1 ? (t('tomorrow') || 'Tomorrow') : nextDay.label;
          nextCard = `<div class="stat-card" id="card-next-schedule">
            <div class="stat-label">${t('nextSchedule') || 'Next schedule'}</div>
            <div class="stat-value" style="font-size:1.2rem"><span class="val-text">${when}</span></div>
            <div class="val-sub" style="font-size:0.8rem;color:var(--text-muted)">${nextDay.onTime || '--:--'}</div>
          </div>`;
        } else {
          nextCard = `<div class="stat-card" id="card-next-schedule">
            <div class="stat-label">${t('nextSchedule') || 'Next schedule'}</div>
            <div class="stat-value" style="font-size:0.95rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${t('noSchedule') || 'No schedule'}"><span class="val-text">${t('noSchedule') || 'No schedule'}</span></div>
          </div>`;
        }
      }
    }

    let autoCard = `<div class="stat-card" id="card-auto-mode" style="cursor:pointer;border-color:${autoOn ? 'var(--accent)' : 'var(--border-subtle)'}; background:var(--card-bg)" onclick="toggleAutoMode()">
      <div class="stat-label" style="display:inline-flex; align-items:center; gap:4px;">${ICONS.ind_auto_mode} <span>${t('autoMode')}</span></div>
      <div class="stat-value" style="font-size:1.1rem;color:${autoOn ? 'var(--accent)' : 'var(--text-muted)'}">${autoOn ? t('on') : t('off')}</div>
    </div>`;

    let restrictionCard = '';
    if (wrEnabled) {
      if (wrActive) {
        restrictionCard = `<div class="stat-card" id="card-restriction" style="border:1px solid var(--danger); background:rgba(239,68,68,0.1)">
          <div class="stat-label" style="color:var(--danger)">${t('waterRestrictionsTitle')}</div>
          <div class="stat-value" style="font-size:1.1rem;color:var(--danger);margin-bottom:2px">${t('active') || 'Active'}</div>
          <div style="font-size:0.8em; color:var(--danger); opacity:0.8">${wrInfoText}</div>
        </div>`;
      } else {
        restrictionCard = `<div class="stat-card" id="card-restriction">
          <div class="stat-label">${t('waterRestrictionsTitle')}</div>
          <div class="stat-value" style="font-size:1.1rem;color:var(--success);margin-bottom:2px">${t('inactive') || 'Inactive'}</div>
          <div style="font-size:0.8em; color:var(--text-muted); opacity:0.7">${wrInfoText}</div>
        </div>`;
      }
    }

    let seasonalCard = `<div class="stat-card" id="card-seasonal">
      <div class="stat-label" style="white-space:normal; display:inline-flex; align-items:center; gap:4px;">${ICONS.ind_seasonal_adjust} <span>${t('seasonalAdjust') || 'Seasonal Adjustment'}</span></div>
      <div style="display:flex; align-items:center; gap:6px;">
        <input type="range" id="dash-season-slider" min="10" max="250" step="10" value="${seasonalVal}" 
               style="flex:1; min-width:0; width:100%;" 
               onchange="saveDashboardSeasonalAdjust(this.value)" 
               oninput="document.getElementById('dash-season-val').innerText=this.value+'%'">
        <div id="dash-season-val" style="font-weight:600; font-size:0.9rem; width:40px; text-align:right;">${seasonalVal}%</div>
      </div>
    </div>`;


    let flowCard = '';
    if (s.flow && s.flow.enabled) {
      const isLeakAlert = s.flow.leakAlert > 0;
      const alertMsg = s.flow.leakAlert === 1 ? (t('leakAlertUnintended') || '⚠ LEAK DETECTED!') : (s.flow.leakAlert === 2 ? (t('leakAlertDryRun') || '⚠ DRY RUN DETECTED!') : '');
      const alertStyle = isLeakAlert ? 'border: 2px solid var(--danger); background: rgba(239, 68, 68, 0.1);' : '';
      flowCard = `<div class="stat-card" id="card-flow-sensor" style="${alertStyle}">
        <div class="stat-label" style="display:flex; align-items:center; justify-content:space-between; width:100%;">
          <span style="display:inline-flex; align-items:center; gap:5px;">${ICONS.ind_flow} <span>${t('flowSensor') || 'Flow Sensor'}</span></span>
          ${isLeakAlert ? `<span style="color:var(--danger); font-size:0.75rem; font-weight:700; background:rgba(239,68,68,0.2); padding:2px 6px; border-radius:4px;">⚠ ALERT</span>` : ''}
        </div>
        <div class="stat-value" style="font-size:1.3rem; color:var(--accent); margin:4px 0;">
          <span class="flow-val-rate">${(s.flow.flowRate || 0).toFixed(1)}</span> <span style="font-size:0.85rem; font-weight:normal; color:var(--text-secondary);">L/min</span>
        </div>
        <div style="font-size:0.8rem; color:var(--text-secondary); display:flex; justify-content:space-between; gap:4px; margin-top:2px;">
          <span>${t('todayVolume') || 'Today'}: <b class="flow-val-today">${(s.flow.todayLiters || 0).toFixed(1)} L</b></span>
          <span>${t('sessionVolume') || 'Session'}: <b class="flow-val-session">${(s.flow.sessionLiters || 0).toFixed(1)} L</b></span>
        </div>
        ${isLeakAlert ? `<div style="font-size:0.75rem; color:var(--danger); font-weight:600; margin-top:4px;">${alertMsg}</div>` : ''}
      </div>`;
    }

    const typeNames = { 0: t('valve'), 1: t('pump'), 2: t('action') };
    const typeIcons = { 0: ICONS.chan_valve, 1: ICONS.chan_pump, 2: ICONS.chan_action };
    let channelHtml = '';
    if (s.channels) s.channels.forEach((ch, i) => {
      let sub = typeNames[ch.type] || t('valve');
      if (ch.pumpName && ch.type === 0) sub += ' • ' + t('pumpAssigned') + ' ' + ch.pumpName;
      channelHtml += `<div class="channel-card ${ch.active ? 'active' : ''}" id="ch-card-${i}" onclick="toggleChannel(${i})">
        <div class="channel-info"><span class="channel-dot"></span><div>
          <div class="channel-name">${typeIcons[ch.type] || ICONS.chan_valve} <span>${ch.name}</span></div>
          <div class="channel-type">${sub}</div>
        </div></div>
        <span style="font-weight:600;color:${ch.active ? 'var(--accent)' : 'var(--text-muted)'}">
          ${ch.active ? t('on') : t('off')}</span>
      </div>`;
    });

    let schedTableHtml = '';
    if (s.timetable && s.timetable.length > 0) {
      schedTableHtml = `<div class="card" id="card-schedule-table"><div class="card-title">${ICONS.nav_schedule} <span>${t('schedule') || 'Schedule'}</span></div>
        <div style="margin-top:12px;" id="sched-table-container">${schedContent}</div></div>`;
    }

    let logHtml = `<div class="card" id="card-log-table"><div class="card-title">${ICONS.nav_log} <span>${t('recentActivity')} (${s.recentLog ? Math.min(s.recentLog.length, 5) : 0})</span></div>
        <div style="margin-top:12px;" id="log-table-container">${logContent}</div></div>`;

    // Write structure to container
    el.innerHTML = `
      <div class="page-header"><h2>${ICONS.nav_dashboard} <span>${t('dashboard')}</span></h2></div>
      <div id="watering-live-banner"></div>
      <div class="grid-4" style="margin-bottom:24px">
        ${sensorHtml}${flowCard}${timerCard}${nextCard}${autoCard}${seasonalCard}${restrictionCard}
      </div>
      ${weatherForecastHtml}
      <div id="channels-section">
        <div class="card-title" style="margin-bottom:12px">${t('channels')}</div>
        <div class="grid-3" id="channels-grid">${channelHtml}</div>
      </div>
      <div class="grid-2" style="margin-top:20px">${schedTableHtml}${logHtml}</div>`;

    window.saveDashboardSeasonalAdjust = function (val) {
      if (window.seasonTimeout) clearTimeout(window.seasonTimeout);
      window.seasonTimeout = setTimeout(async () => {
        await apiPost('/api/settings', { automation: { seasonalAdjust: parseInt(val) } });
        setTimeout(loadDashboard, 500);
      }, 500);
    };

    window.lastStructureKey = structureKey;
    startLiveTicker();
  } else {
    // FAST PATH: In-place DOM updates

    // Update live flow sensor card
    if (s.flow && s.flow.enabled) {
      const card = document.getElementById('card-flow-sensor');
      if (card) {
        const rateEl = card.querySelector('.flow-val-rate');
        if (rateEl) rateEl.textContent = (s.flow.flowRate || 0).toFixed(1);
        const todayEl = card.querySelector('.flow-val-today');
        if (todayEl) todayEl.textContent = (s.flow.todayLiters || 0).toFixed(1) + ' L';
        const sessionEl = card.querySelector('.flow-val-session');
        if (sessionEl) sessionEl.textContent = (s.flow.sessionLiters || 0).toFixed(1) + ' L';
      }
    }

    // 1. Update standard sensor cards
    const updateCard = (id, val) => {
      const card = document.getElementById(id);
      if (card) {
        const textSpan = card.querySelector('.val-text');
        if (textSpan) textSpan.textContent = val;
      }
    };
    if (s.hasTemperature) updateCard('sensor-temp', s.temperature.toFixed(1));
    if (s.hasHumidity) updateCard('sensor-hum', s.humidity.toFixed(0));
    if (s.hasSoilMoisture) updateCard('sensor-soil', s.soilMoisture);
    if (s.mentionSunset && s.sunsetTime && s.sunsetTime > 0) updateCard('sensor-sunset', sunsetStr);
    if (s.weatherEnabled) {
      if (s.durationPast > 0) {
        const val = (s.weatherError || s.rain === undefined) ? t('noWeatherData') : s.rain.toFixed(1);
        updateCard('sensor-rain-past', val);
      }
      if (s.durationForecast > 0) {
        const val = (s.weatherError || s.rainForecast === undefined) ? t('noWeatherData') : s.rainForecast.toFixed(1);
        updateCard('sensor-rain-forecast', val);
      }
    }
    if (s.timer && s.timer.timeEnabled && s.timer.time) {
      updateCard('sensor-timer', s.timer.time);
    }

    // 2. Update next schedule card
    const nextCardEl = document.getElementById('card-next-schedule');
    if (nextCardEl) {
      let whenVal = '';
      let subVal = '';
      let styleTextMuted = false;
      let styleFontSize = '1.2rem';
      let titleVal = '';
      if (!s.automaticMode) {
        whenVal = t('disabled') || 'Disabled';
        styleTextMuted = true;
        styleFontSize = '1rem';
      } else {
        if (nextDay) {
          whenVal = nextDay.offset === 0 ? (t('today') || 'Today') : nextDay.offset === 1 ? (t('tomorrow') || 'Tomorrow') : nextDay.label;
          subVal = nextDay.onTime || '--:--';
        } else {
          whenVal = t('noSchedule') || 'No schedule';
          styleTextMuted = true;
          styleFontSize = '0.95rem';
          titleVal = t('noSchedule') || 'No schedule';
        }
      }
      const valEl = nextCardEl.querySelector('.stat-value');
      if (valEl) {
        valEl.style.fontSize = styleFontSize;
        valEl.style.color = styleTextMuted ? 'var(--text-muted)' : '';
        if (titleVal) valEl.setAttribute('title', titleVal);
        else valEl.removeAttribute('title');
        const textSpan = valEl.querySelector('.val-text');
        if (textSpan) textSpan.textContent = whenVal;
        else valEl.innerHTML = `<span class="val-text">${whenVal}</span>`;
      }
      let subEl = nextCardEl.querySelector('.val-sub');
      if (subVal) {
        if (!subEl) {
          subEl = document.createElement('div');
          subEl.className = 'val-sub';
          subEl.style.fontSize = '0.8rem';
          subEl.style.color = 'var(--text-muted)';
          nextCardEl.appendChild(subEl);
        }
        subEl.textContent = subVal;
        subEl.style.display = 'block';
      } else {
        if (subEl) subEl.style.display = 'none';
      }
    }

    // 3. Update Auto Mode card
    const autoCardEl = document.getElementById('card-auto-mode');
    if (autoCardEl) {
      autoCardEl.style.borderColor = autoOn ? 'var(--accent)' : 'var(--border-subtle)';
      const valEl = autoCardEl.querySelector('.stat-value');
      if (valEl) {
        valEl.style.color = autoOn ? 'var(--accent)' : 'var(--text-muted)';
        valEl.textContent = autoOn ? t('on') : t('off');
      }
    }

    // 4. Update Seasonal Adjust slider (if not actively being dragged/focused)
    const slider = document.getElementById('dash-season-slider');
    const valText = document.getElementById('dash-season-val');
    if (slider && valText && document.activeElement !== slider) {
      slider.value = seasonalVal;
      valText.textContent = seasonalVal + '%';
    }

    // 5. Update Water Restriction Card
    const restCardEl = document.getElementById('card-restriction');
    if (restCardEl) {
      if (wrActive) {
        restCardEl.style.border = '1px solid var(--danger)';
        restCardEl.style.background = 'rgba(239,68,68,0.1)';
        const lbl = restCardEl.querySelector('.stat-label');
        if (lbl) lbl.style.color = 'var(--danger)';
        const val = restCardEl.querySelector('.stat-value');
        if (val) {
          val.style.color = 'var(--danger)';
          val.textContent = t('active') || 'Active';
        }
        const sub = restCardEl.querySelector('div:not(.stat-label):not(.stat-value)');
        if (sub) {
          sub.style.color = 'var(--danger)';
          sub.style.opacity = '0.8';
          sub.innerHTML = wrInfoText;
        }
      } else {
        restCardEl.style.border = '';
        restCardEl.style.background = '';
        const lbl = restCardEl.querySelector('.stat-label');
        if (lbl) lbl.style.color = '';
        const val = restCardEl.querySelector('.stat-value');
        if (val) {
          val.style.color = 'var(--success)';
          val.textContent = t('inactive') || 'Inactive';
        }
        const sub = restCardEl.querySelector('div:not(.stat-label):not(.stat-value)');
        if (sub) {
          sub.style.color = 'var(--text-muted)';
          sub.style.opacity = '0.7';
          sub.innerHTML = wrInfoText;
        }
      }
    }

    // 6. Update Weather Forecast card
    const weatherCard = document.getElementById('weather-card');
    if (weatherCard) {
      const errInd = weatherCard.querySelector('.weather-error-indicator');
      if (errInd) {
        errInd.innerHTML = s.weatherError ? `${ICONS.status_warning} ${t('error')}` : '';
      }
      const iconEl = weatherCard.querySelector('.weather-icon-val');
      const conditionKey = `${code}_${isNight}`;
      if (iconEl && iconEl.getAttribute('data-condition') !== conditionKey) {
        iconEl.innerHTML = icon;
        iconEl.setAttribute('data-condition', conditionKey);
      }
      const textEl = weatherCard.querySelector('.weather-text-val');
      if (textEl) textEl.textContent = textVal;
      const precipEl = weatherCard.querySelector('.weather-precip-val');
      if (precipEl) precipEl.textContent = precipVal;
      const tempEl = weatherCard.querySelector('.weather-temp-val');
      if (tempEl) tempEl.textContent = tempVal;
      const humEl = weatherCard.querySelector('.weather-hum-val');
      if (humEl) humEl.textContent = humVal;
      const windEl = weatherCard.querySelector('.weather-wind-val');
      if (windEl) windEl.textContent = windVal;
      const soilMoistureEl = weatherCard.querySelector('.weather-soil-moisture-sim');
      if (soilMoistureEl) soilMoistureEl.textContent = soilMoistureSimStr;
      const soilTempEl = weatherCard.querySelector('.weather-soil-temp-sim');
      if (soilTempEl) soilTempEl.textContent = soilTempSimStr;
      const sunsetEl = weatherCard.querySelector('.weather-sunset-val');
      if (sunsetEl) sunsetEl.textContent = sunsetStr;
      const sourceEl = weatherCard.querySelector('.weather-source-val');
      if (sourceEl) sourceEl.innerHTML = `${t('source')}: ${sourceText} | ${t('lastWeatherUpdate')}: <span class="weather-updated-val">${updatedTimeStr}</span>`;
    }

    // 7. Update Channel Cards in-place (preserves CSS pulsating animation)
    const typeNames = { 0: t('valve'), 1: t('pump'), 2: t('action') };
    if (s.channels) s.channels.forEach((ch, i) => {
      const card = document.getElementById(`ch-card-${i}`);
      if (card) {
        const wasActive = card.classList.contains('active');
        if (wasActive !== !!ch.active) {
          card.classList.toggle('active', !!ch.active);
        }
        const toggleTextEl = card.querySelector('.channel-info + span');
        if (toggleTextEl) {
          const expectedText = ch.active ? t('on') : t('off');
          if (toggleTextEl.textContent !== expectedText) {
            toggleTextEl.textContent = expectedText;
            toggleTextEl.style.color = ch.active ? 'var(--accent)' : 'var(--text-muted)';
          }
        }
        const typeEl = card.querySelector('.channel-type');
        if (typeEl) {
          let sub = typeNames[ch.type] || t('valve');
          if (ch.pumpName && ch.type === 0) sub += ' • ' + t('pumpAssigned') + ' ' + ch.pumpName;
          if (typeEl.textContent !== sub) {
            typeEl.textContent = sub;
          }
        }
        const nameEl = card.querySelector('.channel-name span');
        if (nameEl && nameEl.textContent !== ch.name) {
          nameEl.textContent = ch.name;
        }
      }
    });

    // 8. Update Schedule Table container
    const schedContainer = document.getElementById('sched-table-container');
    if (schedContainer) {
      schedContainer.innerHTML = schedContent;
    }

    // 9. Update Log Table container
    const logContainer = document.getElementById('log-table-container');
    if (logContainer) {
      const logTitleEl = document.querySelector('#card-log-table .card-title span');
      if (logTitleEl) {
        logTitleEl.textContent = `${t('recentActivity')} (${s.recentLog ? Math.min(s.recentLog.length, 5) : 0})`;
      }
      logContainer.innerHTML = logContent;
    }

    // 10. Direct call to update the live banner text immediately
    updateLiveBanner();
  }
}

async function toggleAutoMode() {
  try {
    const d = await api('/api/automodetoggle');
    statusData.automaticMode = d.automaticMode;
    renderDashboard();
    setTimeout(loadDashboard, 500);
  } catch (e) { }
}

function statCard(id, label, value, unit, source = '') {
  let valStyle = value === t('noWeatherData') ? 'font-size: 1.0rem;' : '';
  let sourceHtml = '';
  if (source && source.trim() !== '') {
    sourceHtml = `<div class="val-sub" style="font-size:0.7rem; color:var(--text-muted); font-style:italic; margin-top:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${source}</div>`;
  }
  return `<div class="stat-card" id="${id}">
    <div>
      <div class="stat-label">${label}</div>
      <div class="stat-value" style="${valStyle}"><span class="val-text">${value}</span><span class="stat-unit">${unit}</span></div>
    </div>
    ${sourceHtml}
  </div>`;
}

// MARK: Timer
// Only circuits (valves), pumps auto-managed
async function loadTimer() {
  try {
    const tm = await api('/api/timer');
    if (!statusData) statusData = await api('/api/status');
    renderTimer(tm);
  } catch (e) { }
}

function renderTimer(tm) {
  const el = document.getElementById('section-timer'); if (!el) return;
  const channels = (statusData && statusData.channels) || [];
  const circuits = channels.map((ch, i) => ({ ...ch, idx: i })).filter(ch => ch.type !== 1);

  window.isTimerScheduled = tm.timeEnabled;

  let selChannels = (tm.selectedChannels || []).filter(c => c >= 0);
  if (selChannels.length === 0) {
    selChannels = circuits.map(c => c.idx); // Default check all
    tm.selectedChannels = selChannels;
  }

  let chSelect = '';
  circuits.forEach(ch => {
    const sel = selChannels.includes(ch.idx);
    chSelect += `<div class="toggle-row">
      <div><div class="label">${ch.name}</div></div>
      <label class="toggle"><input type="checkbox" id="tmr-ch-${ch.idx}" ${sel ? 'checked' : ''} onchange="timerFormChanged()">
        <span class="toggle-slider"></span></label>
    </div>`;
  });

  let timeVal = '';
  if (tm.time) { const p = tm.time.split(':'); if (p.length === 2) timeVal = `${p[0].padStart(2, '0')}:${p[1].padStart(2, '0')}`; }

  let schedBanner = '';
  if (tm.timeEnabled) {
    schedBanner = `<div id="tmr-time-container" class="card" style="border-color:var(--accent); background:rgba(33,150,243,0.05); margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:inline-flex; align-items:center; gap:6px;">${ICONS.nav_schedule} <span><strong>${t('timerScheduled')}:</strong> ${timeVal} Uhr</span></div>
          <button id="tmr-btn-cancel" class="btn btn-xs btn-danger" onclick="cancelTimer()">${t('cancel')}</button>
        </div>
      </div>`;
  }

  el.innerHTML = `
    <div class="page-header"><h2>${ICONS.nav_timer} <span>${t('timer')}</span></h2></div>
    ${schedBanner}
    <div class="card">
      <div class="card-title">${t('timerSettings')}</div>
      
      <div class="form-group" style="margin-top:12px">
        <label>${t('timerDuration')} ${tip('tipTimerDuration')}</label>
        <div style="display:flex; gap:12px; align-items:center;">
          <input type="range" id="tmr-dur-slider" min="1" max="120" value="${tm.duration || 30}" style="flex:1" oninput="document.getElementById('tmr-dur').value=this.value; timerFormChanged()">
          <input type="number" id="tmr-dur" value="${tm.duration || 30}" min="1" max="999" style="width:80px" onchange="document.getElementById('tmr-dur-slider').value=this.value; timerFormChanged()">
        </div>
      </div>

      <div class="card-header" style="margin-top:20px; border-top:1px solid var(--border-subtle); padding-top:16px; margin-bottom:4px;">
        <div class="card-title">${t('selectChannels')}</div>
        <button class="btn btn-xs btn-secondary" onclick="toggleAllTimerChannels()">${t('toggleAll')}</button>
      </div>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:12px">
        ${t('pumpsAutoSwitched')}
      </div>
      <div>
        ${chSelect || `<div style="color:var(--text-muted);padding:12px 0">${t('noCircuits')}</div>`}
      </div>

      <div style="margin-top:24px;">
        <div class="form-group">
          <label>${t('scheduleTime')}</label>
          <div style="display:flex; gap:8px;">
            <input type="time" id="tmr-time" value="${timeVal}" style="flex:1">
            <button id="tmr-btn-sched" class="btn btn-secondary" onclick="scheduleTimerBtn()">${t('scheduleAction')}</button>
          </div>
        </div>
      </div>

      <div style="display:flex;gap:8px;margin-top:24px">
        <button id="tmr-btn-start" class="btn btn-primary" style="flex:1" onclick="startTimerNow()">${ICONS.act_start} ${t('startNow')}</button>
        <button class="btn btn-danger" style="flex:1" onclick="stopTimer()">${ICONS.act_stop} ${t('stopAll')}</button>
      </div>
    </div>`;
}

function toggleAllTimerChannels() {
  const channels = (statusData && statusData.channels) || [];
  const circuits = channels.map((ch, i) => ({ ...ch, idx: i })).filter(ch => ch.type !== 1);
  const allChecked = circuits.every(ch => { const cb = document.getElementById(`tmr-ch-${ch.idx}`); return cb && cb.checked; });
  circuits.forEach(ch => { const cb = document.getElementById(`tmr-ch-${ch.idx}`); if (cb) cb.checked = !allChecked; });
  timerFormChanged();
}

function getTimerFormData() {
  const channels = (statusData && statusData.channels) || [];
  const sel = [];
  channels.forEach((_, i) => { const cb = document.getElementById(`tmr-ch-${i}`); if (cb && cb.checked) sel.push(i); });
  const ts = document.getElementById('tmr-time').value;
  return {
    duration: parseInt(document.getElementById('tmr-dur').value) || 30,
    time: ts, timeEnabled: window.isTimerScheduled,
    allChannels: false, selectedChannels: sel
  };
}

async function timerFormChanged() {
  try { await fetch('/api/timer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(getTimerFormData()) }); } catch (e) { }
}

async function scheduleTimerBtn() {
  const data = getTimerFormData();
  data.timeEnabled = true;
  if (!data.time || data.time === "") { toast(t('pleaseSelectTime'), 'warning'); return; }
  window.isTimerScheduled = true;
  apiPost('/api/timer', data).then(() => {
    toast(t('timerScheduledText') || 'Timer scheduled', 'success');
    loadTimer();
  });
}

async function cancelTimer() {
  const data = getTimerFormData();
  data.timeEnabled = false;
  await apiPost('/api/timer', data);
  toast(t('cancel'), 'info');
  loadTimer(); // refresh
}

async function startTimerNow() {
  const data = getTimerFormData();
  if (!data.selectedChannels || data.selectedChannels.length === 0) {
    toast(t('pleaseSelectChannel') || 'Please select at least one channel.', 'warning');
    return;
  }

  const wrWarnManual = (settingsData && settingsData.automation && settingsData.automation.waterRestrictionWarnManual) ||
    (statusData && statusData.waterRestrictionWarnManual);
  const wrActive = statusData && statusData.waterRestrictionActive;

  if (wrActive && wrWarnManual) {
    const confirmed = await customConfirm(
      `${ICONS.status_warning} <span>${t('waterRestrictionWarnTitle') || 'Water restriction active!'}</span>`,
      t('waterRestrictionWarnManualMsg') || 'A water restriction is currently active (temperature or time limits exceeded). Do you want to start watering manually anyway?',
      t('startAnyway') || 'Start anyway',
      t('cancel') || 'Cancel'
    );
    if (!confirmed) return;
  }

  data.action = 'start';
  try {
    const r = await fetch('/api/timerstart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const res = await r.json();
    if (res.status) {
      toast(t('saved'), 'success');
      loadDashboard();
      showSection('dashboard');
    } else {
      toast(t('error') + ': ' + (res.message || ''), 'error');
    }
  } catch (e) {
    toast(t('error'), 'error');
  }
}

async function stopTimer() {
  await api('/api/stop');
  toast(ICONS.act_stop + ' ' + (t('stopAll') || 'All stopped'), 'info');
  if (currentSection === 'dashboard') loadDashboard();
  if (currentSection === 'timer') loadTimer();
}

// MARK: Schedule
let currentSchedules = [];

async function loadSchedule() {
  try {
    const sch = await api('/api/timetable');
    if (!statusData) statusData = await api('/api/status');
    if (sch) {
      currentSchedules = sch.schedules || [];
      window.maxSchedules = sch.maxSchedules || 8;
    }
    renderSchedule();
  } catch (e) { }
}

function renderSchedule() {
  const el = document.getElementById('section-schedule'); if (!el) return;
  const dayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const channels = (statusData && statusData.channels) || [];

  let html = `<div class="page-header">
    <h2>${ICONS.nav_schedule} <span>${t('schedule')}</span></h2>
    <div class="subtitle" style="margin-top:4px">${t('tipSchedule')}</div>
  </div>`;

  let visibleCount = 0;
  currentSchedules.forEach((day, di) => {
    // Migrate old buggy 00:00 defaults back to -1 if they have no active days
    if (!day.enabled && (day.onTime === 0 || day.onTime === '00:00') && (!day.activeDays || day.activeDays.every(d => !d))) {
      day.onTime = -1;
    }
    day._isEmpty = (!day.enabled && (day.onTime === -1 || day.onTime === '' || day.onTime === '--:--'));
    if (!day._isEmpty) visibleCount++;
  });

  currentSchedules.forEach((day, di) => {
    // Hide unused/deleted schedules
    if (day._isEmpty) return;

    let tv = '';
    if (typeof day.onTime === 'string' && day.onTime.includes(':')) tv = day.onTime;
    else if (typeof day.onTime === 'number' && day.onTime >= 0) tv = `${String(Math.floor(day.onTime / 100)).padStart(2, '0')}:${String(day.onTime % 100).padStart(2, '0')}`;

    let chRows = '';
    let lastValveIdx = -1;
    channels.forEach((ch, ci) => { if (ch.type !== 1) lastValveIdx = ci; });

    channels.forEach((ch, ci) => {
      if (ch.type === 1) return; // Skip pumps
      const dur = (day.durations && day.durations[ci]) || 0;
      let borderB = ci === lastValveIdx ? 'none' : '1px solid var(--border-subtle)';
      chRows += `<div style="display:flex; flex-wrap:nowrap; margin-bottom:0; padding:6px 0; border-bottom:${borderB}; align-items:center;">
        <div style="font-size:0.85rem; flex:1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right:10px;">${ch.name}</div>
        <div style="display:flex; align-items:center; gap:6px;">
          <input type="number" id="sch-d${di}-c${ci}" value="${dur}" min="0" max="999"
                 style="width:70px;padding:6px;font-size:0.85rem; text-align:left" onchange="updateScheduleState()">
          <div style="font-size:0.75rem;color:var(--text-muted);width:35px">${t('min')}</div>
        </div>
      </div>`;
    });

    let dayCheckboxes = '<div style="display:flex;gap:6px;margin-bottom:16px;flex-wrap:wrap;">';
    for (let d = 0; d < 7; d++) {
      let shortName = t(dayKeys[d]).substring(0, 2);
      let fullName = t(dayKeys[d]);
      let checked = day.activeDays && day.activeDays[d] ? 'checked' : '';
      dayCheckboxes += `<label class="day-checkbox">
            <input type="checkbox" id="sch-d${di}-day${d}" ${checked} onchange="updateScheduleState()">
            <span><span class="day-short">${shortName}</span><span class="day-full">${fullName}</span></span>
        </label>`;
    }
    dayCheckboxes += '</div>';

    let activeDaysStr = '';
    if (day.activeDays) {
      const activeIndices = [];
      day.activeDays.forEach((act, idx) => { if (act) activeIndices.push(idx); });
      if (activeIndices.length === 7) {
        activeDaysStr = t('daily');
      } else if (activeIndices.length === 5 && !day.activeDays[5] && !day.activeDays[6]) {
        activeDaysStr = t('weekdays');
      } else if (activeIndices.length === 2 && day.activeDays[5] && day.activeDays[6]) {
        activeDaysStr = t('weekend');
      } else if (activeIndices.length > 0) {
        activeDaysStr = activeIndices.map(idx => t(dayKeys[idx]).substring(0, 2)).join(', ');
      } else {
        activeDaysStr = t('noDays');
      }
    } else {
      activeDaysStr = t('noDays');
    }

    html += `<div class="day-card">
      <div class="day-card-header" onclick="this.parentElement.classList.toggle('open')">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;min-width:0;">
          <span class="day-card-arrow" style="font-size:0.75rem;color:var(--text-muted);">▼</span>
          <label class="toggle" onclick="event.stopPropagation()">
            <input type="checkbox" id="sch-en-${di}" ${day.enabled ? 'checked' : ''} onchange="updateScheduleState()">
            <span class="toggle-slider"></span></label>
          <span style="font-weight:600;white-space:nowrap;">${t('scheduleTitle')} ${di + 1}</span>
          <span class="day-card-summary" style="color:var(--text-muted);font-size:0.8rem;font-weight:normal;margin-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">(${tv || '--:--'} &bull; ${activeDaysStr})</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-left:8px;" onclick="event.stopPropagation()">
          <button class="btn-icon danger" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('deleteEntry')}" onclick="deleteSchedule(${di})">${ICONS.act_delete}</button>
        </div>
      </div>
      <div class="day-card-body">
        <div class="form-group" style="margin-top:4px"><label>${t('scheduleTime')}</label>
          <input type="time" id="sch-time-${di}" value="${tv}" onchange="updateScheduleState()"></div>
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:8px">${t('days')}:</div>
        ${dayCheckboxes}
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:8px">${t('duration')} pro Kanal (${t('min')}):</div>
        ${chRows}
      </div></div>`;
  });

  visibleCount = currentSchedules.filter(day => !day._isEmpty).length;
  html += `<div class="schedule-actions-row">`;
  if (visibleCount < (window.maxSchedules || 8)) {
    html += `<button class="btn btn-secondary btn-add-sched" onclick="addSchedule()">${ICONS.act_add} ${t('addSchedule')}</button>`;
  }
  html += `<button class="btn btn-primary btn-save-sched" onclick="saveSchedule()">${ICONS.act_save} ${t('save')}</button>`;
  html += `<button class="btn btn-danger btn-reset-sched" onclick="resetAllSchedules()">${ICONS.act_reset} ${t('resetAllSchedules')}</button>`;
  html += `</div>`;
  el.innerHTML = html;
}

async function resetAllSchedules() {
  const confirm = await customConfirm(t('resetSchedulesConfirmTitle'), t('resetSchedulesConfirmText'));
  if (!confirm) return;
  currentSchedules = [];
  for (let i = 0; i < (window.maxSchedules || 8); i++) {
    currentSchedules.push({
      enabled: false,
      onTime: -1,
      activeDays: [false, false, false, false, false, false, false],
      durations: Array(statusData?.channels?.length || 6).fill(0)
    });
  }
  await apiPost('/api/timetable', { schedules: currentSchedules });
  toast(t('saved'), 'success');
  renderSchedule();
}

function updateScheduleState() {
  for (let di = 0; di < currentSchedules.length; di++) {
    let en = document.getElementById(`sch-en-${di}`);
    if (en) {
      currentSchedules[di].enabled = en.checked;
      const timeEl = document.getElementById(`sch-time-${di}`);
      currentSchedules[di].onTime = timeEl ? timeEl.value : -1;
      if (!currentSchedules[di].activeDays) currentSchedules[di].activeDays = [];
      for (let d = 0; d < 7; d++) {
        let dInp = document.getElementById(`sch-d${di}-day${d}`);
        if (dInp) currentSchedules[di].activeDays[d] = dInp.checked;
      }
      if (!currentSchedules[di].durations) currentSchedules[di].durations = [];
      for (let c = 0; c < 6; c++) {
        let inp = document.getElementById(`sch-d${di}-c${c}`);
        if (inp) currentSchedules[di].durations[c] = parseInt(inp.value) || 0;
      }
    }
  }
}

window.addSchedule = function () {
  updateScheduleState();
  let added = false;
  for (let i = 0; i < currentSchedules.length; i++) {
    let s = currentSchedules[i];
    if (s._isEmpty) {
      s.enabled = true;
      s.onTime = "";
      s.activeDays = [false, false, false, false, false, false, false];
      added = true;
      break;
    }
  }
  if (added) renderSchedule();
};

window.deleteSchedule = function (idx) {
  updateScheduleState();
  if (currentSchedules[idx]) {
    currentSchedules[idx].enabled = false;
    currentSchedules[idx].onTime = -1;
    currentSchedules[idx].activeDays = [false, false, false, false, false, false, false];
    currentSchedules[idx].durations = Array(9).fill(0);
  }
  renderSchedule();
};

async function saveSchedule() {
  updateScheduleState();
  const schedules = [];
  for (let d = 0; d < currentSchedules.length; d++) {
    const ts = currentSchedules[d].onTime;
    let ot = -1;
    if (ts && ts !== -1) {
      if (typeof ts === 'string' && ts.includes(':')) {
        const p = ts.split(':'); ot = parseInt(p[0]) * 100 + parseInt(p[1]);
      } else {
        ot = ts;
      }
    }
    schedules.push({
      enabled: currentSchedules[d].enabled,
      onTime: ot,
      activeDays: currentSchedules[d].activeDays || [false, false, false, false, false, false, false],
      durations: currentSchedules[d].durations || Array(9).fill(0)
    });
  }
  await apiPost('/api/timetable', { schedules });
  toast(t('saved'), 'success');
}

// MARK: Settings
let settingsTab = 'channels';

async function loadSettings() {
  if (settingsData) renderSettings();
  try { settingsData = await api('/api/settings'); renderSettings(); } catch (e) { }
}

function renderSettings() {
  const el = document.getElementById('section-settings'); if (!el) return;
  const tabs = ['channels', 'sensors', 'flow', 'logic', 'automation', 'network', 'weather', 'restrictions', 'mqtt', 'system'];
  const labels = { channels: t('channels'), sensors: t('sensors'), flow: t('flowSensor'), logic: t('logic'), network: t('network'), weather: t('weather'), automation: t('automation'), restrictions: t('waterRestrictionsTitle'), mqtt: t('mqtt'), system: t('system') };
  let tabH = '<div class="tabs">';
  tabs.forEach(tb => { tabH += `<button class="tab-btn ${settingsTab === tb ? 'active' : ''}" onclick="settingsTab='${tb}';renderSettings()">${labels[tb]}</button>`; });
  tabH += '</div>';
  let content = '';
  switch (settingsTab) {
    case 'channels': content = renderChannelsTab(); break;
    case 'sensors': content = renderSensorsTab(); break;
    case 'flow': content = renderFlowTab(); break;
    case 'logic': content = renderLogicTab(); break;
    case 'network': content = renderNetworkTab(); break;
    case 'weather': content = renderWeatherTab(); break;
    case 'automation': content = renderAutomationTab(); break;
    case 'restrictions': content = renderRestrictionsTab(); break;
    case 'mqtt': content = renderMqttTab(); break;
    case 'system': content = renderSystemSettingsTab(); break;
  }
  el.innerHTML = `<div class="page-header"><h2>${ICONS.nav_settings} <span>${t('settings')}</span></h2></div>${tabH}<div class="card">${content}</div>`;
}

// MARK: Channels settings
function renderChannelsTab() {
  const chs = settingsData.channels || []; const count = settingsData.channelCount || 0;
  let html = '';
  for (let i = 0; i < count; i++) {
    const ch = chs[i] || {};
    let pumpOpts = `<option value="-1">${t('none')}</option>`;
    for (let j = 0; j < count; j++) { if (chs[j] && chs[j].type === 1) pumpOpts += `<option value="${j}" ${ch.pumpChannelIndex === j ? 'selected' : ''}>${chs[j].name}</option>`; }
    html += `<div class="channel-item">
      <div class="channel-item-header">
        <span class="channel-item-title">${t('channelLabel')} #${i + 1}</span>
        <div class="channel-item-header-toggle">
          <label class="toggle"><input type="checkbox" id="ch-en-${i}" ${ch.enabled !== false ? 'checked' : ''}><span class="toggle-slider"></span></label>
          <span class="label" style="font-size:0.85rem; color:var(--text-secondary);">${t('enabled')} ${tip('tipEnabled')}</span>
        </div>
        <div class="channel-item-actions">
          ${i > 0 ? `<button class="btn-icon" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('moveUp')}" onclick="moveChannel(${i},-1)">▲</button>` : ''}
          ${i < count - 1 ? `<button class="btn-icon" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('moveDown')}" onclick="moveChannel(${i},1)">▼</button>` : ''}
          <button class="btn-icon danger" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('deleteEntry')}" onclick="deleteChannel(${i})">${ICONS.act_delete}</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:2"><label>${t('name')}</label>
          <input type="text" id="ch-name-${i}" value="${ch.name || ''}"></div>
        <div class="form-group" style="flex:1"><label>${t('type')} ${tip('tipChannelType')}</label>
          <select id="ch-type-${i}">
            <option value="0" ${ch.type === 0 ? 'selected' : ''}>${t('valve')}</option>
            <option value="1" ${ch.type === 1 ? 'selected' : ''}>${t('pump')}</option>
            <option value="2" ${ch.type === 2 ? 'selected' : ''}>${t('actions')}</option>
          </select></div>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1"><label>${t('relayPin')} ${tip('tipRelayPin')}</label>
          <input type="number" id="ch-relay-${i}" value="${ch.relayPin >= 0 ? ch.relayPin : ''}" min="-1" max="39"></div>
        <div class="form-group" style="flex:1"><label>${t('buttonPin')} ${tip('tipButtonPin')}</label>
          <input type="number" id="ch-btn-${i}" value="${ch.buttonPin >= 0 ? ch.buttonPin : ''}" min="-1" max="39"></div>
        <div class="form-group" style="flex:1"><label>${t('ledPin')} ${tip('tipLedPin')}</label>
          <input type="number" id="ch-led-${i}" value="${ch.ledPin >= 0 ? ch.ledPin : ''}" min="-1" max="39"></div>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1"><label>${t('maxRunTime')} ${tip('tipMaxRunTime')}</label>
          <input type="number" id="ch-max-${i}" value="${ch.maxRunTime || 180}" min="1" max="240"></div>
        <div class="form-group" style="flex:1"><label>${t('pumpAssignment')} ${tip('tipPump')}</label>
          <select id="ch-pump-${i}">${pumpOpts}</select></div>
      </div>
    </div>`;
  }
  html += `<div class="settings-actions">
    <button class="btn btn-secondary" onclick="addChannel()">${ICONS.act_add} ${t('addChannel')}</button>
    <button class="btn btn-primary" onclick="saveChannels()">${ICONS.act_save} ${t('save')}</button>
  </div>`;
  return html;
}

function addChannel() {
  readChannelFormIntoData();
  const c = settingsData.channelCount || 0;
  if (c >= 9) { toast(t('maxNineChannels'), 'warning'); return; }
  settingsData.channelCount = c + 1;
  if (!settingsData.channels) settingsData.channels = [];
  settingsData.channels.push({ name: t('channelLabel') + ' #' + (c + 1), type: 0, relayPin: -1, buttonPin: -1, ledPin: -1, enabled: true, maxRunTime: 180, pumpChannelIndex: -1 });
  renderSettings();
}
function deleteChannel(idx) {
  if ((settingsData.channelCount || 0) <= 1) { toast(t('minOneChannel'), 'warning'); return; }
  readChannelFormIntoData();
  settingsData.channels.splice(idx, 1); settingsData.channelCount = settingsData.channels.length;
  renderSettings();
}
function moveChannel(idx, dir) {
  readChannelFormIntoData();
  const n = idx + dir; if (n < 0 || n >= settingsData.channelCount) return;
  [settingsData.channels[idx], settingsData.channels[n]] = [settingsData.channels[n], settingsData.channels[idx]];
  renderSettings();
}
function readChannelFormIntoData() {
  for (let i = 0; i < (settingsData.channelCount || 0); i++) {
    const ne = document.getElementById(`ch-name-${i}`); if (!ne) continue;
    settingsData.channels[i] = {
      name: ne.value,
      type: parseInt(document.getElementById(`ch-type-${i}`)?.value) || 0,
      relayPin: parseInt(document.getElementById(`ch-relay-${i}`)?.value || -1),
      buttonPin: parseInt(document.getElementById(`ch-btn-${i}`)?.value || -1),
      ledPin: parseInt(document.getElementById(`ch-led-${i}`)?.value || -1),
      maxRunTime: parseInt(document.getElementById(`ch-max-${i}`)?.value) || 180,
      pumpChannelIndex: parseInt(document.getElementById(`ch-pump-${i}`)?.value || -1),
      enabled: document.getElementById(`ch-en-${i}`)?.checked || false
    };
    const ch = settingsData.channels[i];
    if (isNaN(ch.relayPin)) ch.relayPin = -1;
    if (isNaN(ch.buttonPin)) ch.buttonPin = -1;
    if (isNaN(ch.ledPin)) ch.ledPin = -1;
  }
}
async function saveChannels() {
  readChannelFormIntoData();
  await apiPost('/api/channels', {
    channelCount: settingsData.channelCount,
    channels: settingsData.channels
  });
  toast(t('saved'), 'success'); toast(t('rebootRecommended'), 'info');
}

// MARK: Sensors settings
// Sensor type --> which fields to show
// 0=None, 1=DHT11, 2=DHT22, 3=SHT31, 4=SHT40, 5=BME280,
// 6=SOIL_ANALOG, 7=SOIL_CAPACITIVE, 8=DS18B20, 9=RAIN_ANALOG
function sensorFields(type) {
  switch (type) {
    case 1: case 2: return { data: true, power: false, i2c: false, temp: true, hum: true, press: false, soil: false, rain: false, heater: false };  // DHT11, DHT22
    case 3: case 4: return { data: false, power: false, i2c: true, temp: true, hum: true, press: false, soil: false, rain: false, heater: true };   // SHT31, SHT40
    case 5: return { data: false, power: false, i2c: true, temp: true, hum: true, press: true, soil: false, rain: false, heater: false };            // BME280
    case 6: return { data: true, power: true, i2c: false, temp: false, hum: false, press: false, soil: true, rain: false };           // SOIL_ANALOG
    case 7: return { data: true, power: false, i2c: false, temp: false, hum: false, press: false, soil: true, rain: false };          // SOIL_CAPACITIVE
    case 8: return { data: true, power: false, i2c: false, temp: true, hum: false, press: false, soil: false, rain: false };          // DS18B20
    case 9: return { data: true, power: true, i2c: false, temp: false, hum: false, press: false, soil: false, rain: true };           // RAIN_ANALOG
    case 10: return { data: true, power: true, i2c: false, temp: false, hum: false, press: false, soil: false, rain: false };         // RAIN_DIGITAL
    default: return { data: true, power: true, i2c: true, temp: true, hum: true, press: true, soil: false, rain: false };
  }
}

function renderSensorsTab() {
  const sns = settingsData.sensors || []; const count = settingsData.sensorCount || 0;
  const sTypes = [{ v: 0, l: t('none') }, { v: 1, l: 'DHT11' }, { v: 2, l: 'DHT22' }, { v: 3, l: 'SHT3x (SHT30/31/35)' },
  { v: 4, l: 'SHT4x (SHT40/41/45)' }, { v: 5, l: 'BME280' }, { v: 6, l: 'SOIL_ANALOG' },
  { v: 7, l: 'SOIL_CAPACITIVE' }, { v: 8, l: 'DS18B20' }, { v: 9, l: 'RAIN_ANALOG' }, { v: 10, l: 'RAIN_DIGITAL' }];
  let html = '';
  for (let i = 0; i < count; i++) {
    const s = sns[i] || {};
    const sf = sensorFields(s.type || 0);
    let tOpts = sTypes.map(st => `<option value="${st.v}" ${s.type === st.v ? 'selected' : ''}>${st.l}</option>`).join('');
    html += `<div class="channel-item">
      <div class="channel-item-header">
        <span class="channel-item-title">${t('sensorLabel')} #${i + 1}</span>
        <div class="channel-item-header-toggle">
          <label class="toggle"><input type="checkbox" id="sn-en-${i}" ${s.enabled ? 'checked' : ''}><span class="toggle-slider"></span></label>
          <span class="label" style="font-size:0.85rem; color:var(--text-secondary);">${t('enabled')} ${tip('tipSensorEnabled')}</span>
        </div>
        <div class="channel-item-actions">
          ${i > 0 ? `<button class="btn-icon" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('moveUp')}" onclick="moveSensor(${i},-1)">▲</button>` : ''}
          ${i < count - 1 ? `<button class="btn-icon" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('moveDown')}" onclick="moveSensor(${i},1)">▼</button>` : ''}
          <button class="btn-icon danger" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="${t('deleteEntry')}" onclick="deleteSensor(${i})">${ICONS.act_delete}</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:2"><label>${t('name')}</label>
          <input type="text" id="sn-name-${i}" value="${s.name || ''}"></div>
        <div class="form-group" style="flex:1"><label>${t('sensorType')} ${tip('tipSensorType')}</label>
          <select id="sn-type-${i}" onchange="readSensorFormIntoData();renderSettings()">${tOpts}</select></div>
      </div>
      <div class="form-row">
        ${sf.data ? `<div class="form-group" style="flex:1;max-width:150px"><label>${t('dataPin')} ${tip('tipDataPin')}</label>
          <input type="number" id="sn-data-${i}" value="${s.dataPin >= 0 ? s.dataPin : ''}" min="-1" max="39"></div>` : ''}
        ${sf.power ? `<div class="form-group" style="flex:1;max-width:150px"><label>${t('powerPin')} ${tip('tipPowerPin')}</label>
          <input type="number" id="sn-power-${i}" value="${s.powerPin >= 0 ? s.powerPin : ''}" min="-1" max="39" placeholder="optional (-1)"></div>` : ''}
        ${sf.i2c ? `<div class="form-group" style="flex:1;max-width:150px"><label>${t('i2cAddress')} ${tip('tipI2cAddress')}</label>
          <input type="number" id="sn-i2c-${i}" value="${s.i2cAddress >= 0 ? s.i2cAddress : ''}" min="-1" max="127"></div>` : ''}
        ${(s.type === 6 || s.type === 7 || s.type === 9) ? `
          <div class="form-group" style="flex:1;max-width:140px"><label>${s.type === 9 ? t('rainMin') : t('soilMin')} ${tip(s.type === 9 ? 'tipRainMin' : 'tipSoilMin')}</label>
            <input type="number" id="sn-soilmin-${i}" value="${s.soilMin !== undefined ? s.soilMin : 4095}" min="0" max="4095"></div>
          <div class="form-group" style="flex:1;max-width:140px"><label>${s.type === 9 ? t('rainMax') : t('soilMax')} ${tip(s.type === 9 ? 'tipRainMax' : 'tipSoilMax')}</label>
            <input type="number" id="sn-soilmax-${i}" value="${s.soilMax !== undefined ? s.soilMax : 0}" min="0" max="4095"></div>
          <div class="form-group calib-btn-group" style="flex:0 0 auto;">
            <label class="calib-btn-label" style="visibility:hidden;">&nbsp;</label>
            <button class="btn btn-secondary calib-trigger-btn" type="button" style="height:42px; display:inline-flex; align-items:center; justify-content:center; gap:6px; box-sizing:border-box;" onclick="openSoilCalibrationModal(${i})">
              ${ICONS.sys_calibrate} ${t('calibrate')}
            </button>
          </div>
        ` : ''}
        ${s.type === 10 ? `
          <div class="form-group" style="flex:1;max-width:180px"><label>${t('activeLevel')} ${tip('tipActiveLevel')}</label>
            <select id="sn-soilmin-${i}" class="form-control">
              <option value="0" ${s.soilMin === 0 ? 'selected' : ''}>Active-Low (0)</option>
              <option value="1" ${s.soilMin === 1 ? 'selected' : ''}>Active-High (1)</option>
            </select></div>
        ` : ''}
      </div>
      ${(sf.temp || sf.hum || sf.press || sf.soil || sf.rain) ? `
      <div class="form-row">
        ${sf.temp ? `<div class="form-group" style="flex:1;max-width:170px"><label>${t('tempOffset')} ${tip('tipOffset')}</label>
          <input type="number" step="0.1" id="sn-tempoffset-${i}" value="${s.tempOffset !== undefined ? s.tempOffset : (s.offset !== undefined ? s.offset : 0)}"></div>` : ''}
        ${sf.hum ? `<div class="form-group" style="flex:1;max-width:170px"><label>${t('humOffset')} ${tip('tipOffset')}</label>
          <input type="number" step="0.1" id="sn-humoffset-${i}" value="${s.humidityOffset !== undefined ? s.humidityOffset : 0}"></div>` : ''}
        ${sf.press ? `<div class="form-group" style="flex:1;max-width:170px"><label>${t('pressOffset')} ${tip('tipOffset')}</label>
          <input type="number" step="0.1" id="sn-pressoffset-${i}" value="${s.pressureOffset !== undefined ? s.pressureOffset : 0}"></div>` : ''}
        ${sf.soil ? `<div class="form-group" style="flex:1;max-width:170px"><label>${t('soilOffset')} ${tip('tipOffset')}</label>
          <input type="number" step="0.5" id="sn-offset-${i}" value="${s.offset !== undefined ? s.offset : 0}"></div>` : ''}
        ${sf.rain ? `<div class="form-group" style="flex:1;max-width:170px"><label>${t('rainOffset')} ${tip('tipOffset')}</label>
          <input type="number" step="0.5" id="sn-offset-${i}" value="${s.offset !== undefined ? s.offset : 0}"></div>` : ''}
      </div>` : ''}
      ${sf.heater ? `
      <div class="sensor-heater-box">
        <div class="sensor-heater-header">
          <div style="font-weight:600; font-size:0.9rem; display:inline-flex; align-items:center; gap:6px;">
            ${ICONS.act_heat} <span>${t('shtHeater')}</span> ${tip('tipShtHeater')}
          </div>
          <div class="sensor-heater-action">
            <div id="sht-heat-status-${i}" style="display:none; font-size:0.85rem; padding:6px 10px; border-radius:6px; font-weight:600;"></div>
            <div class="sensor-heater-duration-wrap" style="display:inline-flex; align-items:center; gap:6px;" title="${t('tipHeaterDuration')}">
              <label style="font-size:0.85rem; color:var(--text-muted); margin:0; white-space:nowrap;">${t('heaterDuration')}:</label>
              <div style="display:inline-flex; align-items:center; gap:2px;">
                <input type="number" id="sn-heaterduration-${i}" value="${s.heaterDuration !== undefined ? s.heaterDuration : 10}" min="2" max="60" step="1" style="width:58px; text-align:center; padding:5px 6px;">
                <span style="font-size:0.85rem; color:var(--text-muted);">s</span>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm btn-heat-now" id="btn-sht-heat-${i}" type="button" 
                    onclick="triggerManualHeater(${i})">
              ${ICONS.act_heat} <span>${t('heatNow')}</span>
            </button>
          </div>
        </div>

        <div class="toggle-row" style="padding:4px 0; border-bottom:none;">
          <div>
            <div class="label" style="font-size:0.85rem;">${t('heaterAuto')}</div>
            <div class="sublabel" style="font-size:0.75rem;">${t('tipHeaterAuto')}</div>
          </div>
          <label class="toggle">
            <input type="checkbox" id="sn-heaterauto-${i}" ${s.heaterAutoEnabled ? 'checked' : ''} onchange="toggleHeaterAutoFields(${i})">
            <span class="toggle-slider"></span>
          </label>
        </div>

        <div id="sn-heater-fields-${i}" style="display:${s.heaterAutoEnabled ? 'block' : 'none'}; margin-top:8px; padding-top:8px; border-top:1px dashed var(--border-subtle);">
          <div class="form-row" style="align-items:flex-end;">
            <div class="form-group" style="flex:1.5 1 220px; min-width:190px; max-width:300px;">
              <label style="white-space:nowrap;">${t('heaterMode')} ${tip('tipHeaterMode')}</label>
              <select id="sn-heatermode-${i}" onchange="updateHeaterModeVisibility(${i})">
                <option value="0" ${s.heaterMode === 0 ? 'selected' : ''}>${t('heaterModeSchedule')}</option>
                <option value="1" ${s.heaterMode === 1 ? 'selected' : ''}>${t('heaterModeThreshold')}</option>
                <option value="2" ${s.heaterMode === 2 ? 'selected' : ''}>${t('heaterModeBoth')}</option>
              </select>
            </div>

            <div class="form-group" id="sn-heater-time-group-${i}" style="flex:1 1 120px; min-width:115px; max-width:150px; display:${(s.heaterMode === 0 || s.heaterMode === 2 || s.heaterMode === undefined) ? 'block' : 'none'};">
              <label style="white-space:nowrap;">${t('heaterTime')} ${tip('tipHeaterTime')}</label>
              <input type="time" id="sn-heatertime-${i}" value="${formatHHMM(s.heaterTime !== undefined ? s.heaterTime : 400)}">
            </div>

            <div class="form-group" id="sn-heater-thresh-group-${i}" style="flex:1.2 1 185px; min-width:180px; max-width:240px; display:${(s.heaterMode === 1 || s.heaterMode === 2) ? 'block' : 'none'};">
              <label style="white-space:nowrap;">${t('heaterThreshold')} ${tip('tipHeaterThreshold')}</label>
              <input type="number" id="sn-heaterthreshold-${i}" value="${s.heaterThreshold !== undefined ? s.heaterThreshold : 95}" min="50" max="100" step="1">
            </div>

            <div class="form-group" id="sn-heater-cooldown-group-${i}" style="flex:1.3 1 200px; min-width:195px; max-width:260px; display:${(s.heaterMode === 1 || s.heaterMode === 2) ? 'block' : 'none'};">
              <label style="white-space:nowrap;">${t('heaterCooldown')} ${tip('tipHeaterCooldown')}</label>
              <input type="number" id="sn-heatercooldown-${i}" value="${s.heaterCooldown !== undefined ? s.heaterCooldown : 120}" min="5" max="1440" step="5">
            </div>
          </div>
        </div>
      </div>
      ` : ''}
    </div>`;
  }
  html += `<div class="settings-actions">
    <button class="btn btn-secondary" onclick="addSensor()">${ICONS.act_add} ${t('addSensor')}</button>
    <button class="btn btn-primary" onclick="saveSensors()">${ICONS.act_save} ${t('save')}</button>
  </div>`;
  return html;
}
function addSensor() {
  readSensorFormIntoData();
  const c = settingsData.sensorCount || 0;
  if (c >= 6) { toast(t('maxSixSensors'), 'warning'); return; }
  settingsData.sensorCount = c + 1;
  if (!settingsData.sensors) settingsData.sensors = [];
  settingsData.sensors.push({ type: 0, dataPin: -1, powerPin: -1, i2cAddress: -1, enabled: false, name: t('sensorLabel') + ' #' + (c + 1), offset: 0, tempOffset: 0, humidityOffset: 0, pressureOffset: 0, heaterAutoEnabled: false, heaterMode: 0, heaterTime: 400, heaterDuration: 10, heaterThreshold: 95, heaterCooldown: 120 });
  renderSettings();
}
function deleteSensor(idx) { readSensorFormIntoData(); settingsData.sensors.splice(idx, 1); settingsData.sensorCount = settingsData.sensors.length; renderSettings(); }
function moveSensor(idx, dir) { readSensorFormIntoData(); const n = idx + dir; if (n < 0 || n >= settingsData.sensorCount) return;[settingsData.sensors[idx], settingsData.sensors[n]] = [settingsData.sensors[n], settingsData.sensors[idx]]; renderSettings(); }
function readSensorFormIntoData() {
  for (let i = 0; i < (settingsData.sensorCount || 0); i++) {
    const ne = document.getElementById(`sn-name-${i}`); if (!ne) continue;
    const type = parseInt(document.getElementById(`sn-type-${i}`)?.value) || 0;
    const prev = settingsData.sensors[i] || {};
    settingsData.sensors[i] = {
      name: ne.value,
      type: type,
      dataPin: parseInt(document.getElementById(`sn-data-${i}`)?.value || -1),
      powerPin: parseInt(document.getElementById(`sn-power-${i}`)?.value || -1),
      i2cAddress: parseInt(document.getElementById(`sn-i2c-${i}`)?.value || -1),
      enabled: document.getElementById(`sn-en-${i}`)?.checked || document.getElementById(`sns-en-${i}`)?.checked || false,
      soilMin: document.getElementById(`sn-soilmin-${i}`) ? (parseInt(document.getElementById(`sn-soilmin-${i}`).value) || 0) : (prev.soilMin !== undefined ? prev.soilMin : 4095),
      soilMax: document.getElementById(`sn-soilmax-${i}`) ? (parseInt(document.getElementById(`sn-soilmax-${i}`).value) || 0) : (prev.soilMax !== undefined ? prev.soilMax : 0),
      offset: document.getElementById(`sn-offset-${i}`) ? (parseFloat(document.getElementById(`sn-offset-${i}`).value) || 0) : (document.getElementById(`sn-tempoffset-${i}`) ? (parseFloat(document.getElementById(`sn-tempoffset-${i}`).value) || 0) : (prev.offset !== undefined ? prev.offset : 0)),
      tempOffset: document.getElementById(`sn-tempoffset-${i}`) ? (parseFloat(document.getElementById(`sn-tempoffset-${i}`).value) || 0) : (prev.tempOffset !== undefined ? prev.tempOffset : 0),
      humidityOffset: document.getElementById(`sn-humoffset-${i}`) ? (parseFloat(document.getElementById(`sn-humoffset-${i}`).value) || 0) : (prev.humidityOffset !== undefined ? prev.humidityOffset : 0),
      pressureOffset: document.getElementById(`sn-pressoffset-${i}`) ? (parseFloat(document.getElementById(`sn-pressoffset-${i}`).value) || 0) : (prev.pressureOffset !== undefined ? prev.pressureOffset : 0),
      heaterAutoEnabled: document.getElementById(`sn-heaterauto-${i}`) ? document.getElementById(`sn-heaterauto-${i}`).checked : (prev.heaterAutoEnabled || false),
      heaterMode: document.getElementById(`sn-heatermode-${i}`) ? (parseInt(document.getElementById(`sn-heatermode-${i}`).value) || 0) : (prev.heaterMode || 0),
      heaterTime: document.getElementById(`sn-heatertime-${i}`) ? parseHHMM(document.getElementById(`sn-heatertime-${i}`).value) : (prev.heaterTime !== undefined ? prev.heaterTime : 400),
      heaterDuration: document.getElementById(`sn-heaterduration-${i}`) ? (parseInt(document.getElementById(`sn-heaterduration-${i}`).value) || 10) : (prev.heaterDuration || 10),
      heaterThreshold: document.getElementById(`sn-heaterthreshold-${i}`) ? (parseInt(document.getElementById(`sn-heaterthreshold-${i}`).value) || 95) : (prev.heaterThreshold || 95),
      heaterCooldown: document.getElementById(`sn-heatercooldown-${i}`) ? (parseInt(document.getElementById(`sn-heatercooldown-${i}`).value) || 120) : (prev.heaterCooldown || 120)
    };
    const s = settingsData.sensors[i];
    if (isNaN(s.dataPin)) s.dataPin = -1; if (isNaN(s.powerPin)) s.powerPin = -1; if (isNaN(s.i2cAddress)) s.i2cAddress = -1;
  }
}

// MARK: SHT Heater UI Helpers
let heaterIntervals = {};

async function triggerManualHeater(idx) {
  const durInput = document.getElementById(`sn-heaterduration-${idx}`);
  const duration = durInput ? (parseInt(durInput.value) || 10) : 10;
  const btn = document.getElementById(`btn-sht-heat-${idx}`);
  const statusDiv = document.getElementById(`sht-heat-status-${idx}`);

  if (btn) btn.disabled = true;

  try {
    const res = await apiPost('/api/sensors/heater', { index: idx, duration: duration });
    if (res && res.status) {
      toast(t('heaterStarted') + ` (${duration}s)`, 'success');

      let remaining = duration;
      if (statusDiv) {
        statusDiv.style.display = 'inline-flex';
        statusDiv.style.alignItems = 'center';
        statusDiv.style.gap = '6px';
        statusDiv.style.background = 'rgba(239, 68, 68, 0.15)';
        statusDiv.style.color = 'var(--danger, #ef4444)';
        statusDiv.innerHTML = `${ICONS.act_heat} <b>${t('heating')}</b> (${remaining}s)`;
      }

      if (heaterIntervals[idx]) clearInterval(heaterIntervals[idx]);
      heaterIntervals[idx] = setInterval(() => {
        remaining--;
        if (remaining > 0) {
          if (statusDiv) statusDiv.innerHTML = `${ICONS.act_heat} <b>${t('heating')}</b> (${remaining}s)`;
        } else if (remaining === 0) {
          if (statusDiv) {
            statusDiv.style.background = 'rgba(59, 130, 246, 0.15)';
            statusDiv.style.color = 'var(--accent, #3b82f6)';
            statusDiv.innerHTML = `${ICONS.act_cool} <b>${t('cooling')}</b> (60s)`;
          }
          if (btn) btn.disabled = false;
        } else if (remaining < 0 && remaining > -60) {
          if (statusDiv) {
            statusDiv.innerHTML = `${ICONS.act_cool} <b>${t('cooling')}</b> (${60 + remaining}s)`;
          }
        } else if (remaining <= -60) {
          clearInterval(heaterIntervals[idx]);
          delete heaterIntervals[idx];
          if (statusDiv) {
            statusDiv.style.display = 'none';
          }
        }
      }, 1000);
    } else {
      const msg = (res && res.sensorUnavailable) ? t('heaterSensorOffline') : (res && res.message ? res.message : t('heaterFailed'));
      toast(msg, 'warning');
      if (btn) btn.disabled = false;
    }
  } catch (err) {
    console.error("Heater error:", err);
    if (btn) btn.disabled = false;
  }
}

function toggleHeaterAutoFields(idx) {
  const chk = document.getElementById(`sn-heaterauto-${idx}`);
  const box = document.getElementById(`sn-heater-fields-${idx}`);
  if (chk && box) {
    box.style.display = chk.checked ? 'block' : 'none';
  }
}

function updateHeaterModeVisibility(idx) {
  const modeSel = document.getElementById(`sn-heatermode-${idx}`);
  if (!modeSel) return;
  const mode = parseInt(modeSel.value) || 0;
  const timeGrp = document.getElementById(`sn-heater-time-group-${idx}`);
  const threshGrp = document.getElementById(`sn-heater-thresh-group-${idx}`);
  const cooldownGrp = document.getElementById(`sn-heater-cooldown-group-${idx}`);

  if (timeGrp) timeGrp.style.display = (mode === 0 || mode === 2) ? 'block' : 'none';
  if (threshGrp) threshGrp.style.display = (mode === 1 || mode === 2) ? 'block' : 'none';
  if (cooldownGrp) cooldownGrp.style.display = (mode === 1 || mode === 2) ? 'block' : 'none';
}
async function saveSensors() {
  readSensorFormIntoData();
  await apiPost('/api/sensors', { sensorCount: settingsData.sensorCount, sensors: settingsData.sensors });
  toast(t('saved'), 'success'); toast(t('rebootRecommended'), 'info');
}


// MARK: Flow Sensor Settings
function renderFlowTab() {
  const f = settingsData.flow || {};
  return `
    <div class="card-title" style="margin-bottom:12px;">${t('flowSensorLong')}</div>
    <div class="toggle-row" style="border-bottom:none">
      <div>
        <div class="label">${t('enableFlowLogic')}</div>
        <div class="sublabel">${t('tipEnableFlowLogic')}</div>
      </div>
      <label class="toggle"><input type="checkbox" id="flow-en" ${f.enabled ? 'checked' : ''}><span class="toggle-slider"></span></label>
    </div>
    <hr style="border-color:var(--border-subtle);margin:0 0 10px 0">
    <div class="form-row" style="margin-top:4px">
      <div class="form-group" style="flex:1;"><label>GPIO Pin ${tip('tipDataPin')}</label>
        <input type="number" id="flow-pin" value="${f.pin !== undefined && f.pin >= 0 ? f.pin : ''}" min="-1" max="39" placeholder="-1"></div>
      <div class="form-group" style="flex:1;"><label>${t('pulsesPerLiter')} ${tip('tipPulsesPerLiter')}</label>
        <input type="number" step="0.1" id="flow-pulses" value="${f.pulsesPerLiter || 450.0}"></div>
      <div class="form-group" style="flex:1;"><label>${t('minFlowThreshold')} ${tip('tipMinFlowThreshold')}</label>
        <input type="number" step="0.1" id="flow-minthreshold" value="${f.minFlowThreshold !== undefined ? f.minFlowThreshold : 0.2}"></div>
    </div>

    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none">
      <div>
        <div class="label">${t('leakProtection')}</div>
        <div class="sublabel">${t('tipLeakProtection')}</div>
      </div>
      <label class="toggle"><input type="checkbox" id="flow-leak-en" ${f.leakDetection ? 'checked' : ''}><span class="toggle-slider"></span></label>
    </div>
    <div class="form-group" style="margin-top:4px; margin-bottom:8px;">
      <label>${t('leakNoDemandTimeout')} ${tip('tipLeakNoDemandTimeout')}</label>
      <input type="number" id="flow-leak-timeout" value="${f.leakFlowWithoutDemandTimeout || 30}" min="5" max="600">
    </div>

    <hr style="border-color:var(--border-subtle);margin:16px 0 0 0">

    <div class="toggle-row" style="border-bottom:none">
      <div>
        <div class="label">${t('dryRunProtection')}</div>
        <div class="sublabel">${t('tipDryRunProtection')}</div>
      </div>
      <label class="toggle"><input type="checkbox" id="flow-dryrun-en" ${f.dryRunProtection ? 'checked' : ''}><span class="toggle-slider"></span></label>
    </div>
    <div class="form-group" style="margin-top:4px; margin-bottom:8px;">
      <label>${t('dryRunTimeout')} ${tip('tipDryRunTimeout')}</label>
      <input type="number" id="flow-dryrun-timeout" value="${f.leakNoFlowTimeout || 60}" min="5" max="600">
    </div>

    <hr style="border-color:var(--border-subtle);margin:16px 0 0 0">

    <div class="settings-actions" style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="saveFlowSettings()">${ICONS.act_save} ${t('save')}</button>
      <button class="btn btn-secondary" onclick="resetFlowCounters('today')">${ICONS.act_reset} ${t('resetFlowToday')}</button>
      <button class="btn btn-secondary" onclick="resetFlowCounters('total')">${ICONS.act_reset} ${t('resetFlowTotal')}</button>
    </div>
  `;
}

async function saveFlowSettings() {
  const pinVal = parseInt(document.getElementById('flow-pin').value);
  const flow = {
    enabled: document.getElementById('flow-en').checked,
    pin: isNaN(pinVal) ? -1 : pinVal,
    pulsesPerLiter: parseFloat(document.getElementById('flow-pulses').value) || 450.0,
    minFlowThreshold: parseFloat(document.getElementById('flow-minthreshold').value) || 0.2,
    leakDetection: document.getElementById('flow-leak-en').checked,
    leakFlowWithoutDemandTimeout: parseInt(document.getElementById('flow-leak-timeout').value) || 30,
    dryRunProtection: document.getElementById('flow-dryrun-en').checked,
    leakNoFlowTimeout: parseInt(document.getElementById('flow-dryrun-timeout').value) || 60
  };
  settingsData.flow = flow;
  await apiPost('/api/settings', { flow });
  toast(t('saved'), 'success');
}

async function resetFlowCounters(which) {
  const isTotal = (which === 'total');
  const msg = isTotal ? t('resetFlowTotalConfirm') : t('resetFlowTodayConfirm');
  if (await customConfirm(t('resetFlow'), msg)) {
    await apiPost('/api/flow/reset' + (isTotal ? '?resetTotal=true' : ''));
    toast(t('saved'), 'success');
    if (currentSection === 'dashboard') loadDashboard();
  }
}

// MARK: Logic settings

function renderLogicTab() {
  const a = settingsData.automation || {};
  return `
    <div class="card-title" style="margin-bottom:12px;">${t('timing')}</div>
    <div class="form-row">
      <div class="form-group" style="flex:1"><label>${t('channelDelay')} ${tip('tipChannelDelay')}</label>
        <input type="number" id="log-chdelay" value="${a.channelDelay || 0}" min="0" max="300"></div>
      <div class="form-group" style="flex:1"><label>${t('seasonalAdjust')} ${tip('tipSeasonalAdjust')}</label>
        <input type="number" id="log-season" value="${a.seasonalAdjust || 100}" min="10" max="500"></div>
    </div>
    <div class="form-row">
      <div class="form-group" style="flex:1"><label>${t('pumpLeadTime')} ${tip('tipPumpLeadTime')}</label>
        <input type="number" id="log-plead" value="${a.pumpLeadTime || 0}" min="0" max="60"></div>
      <div class="form-group" style="flex:1"><label>${t('pumpLagTime')} ${tip('tipPumpLagTime')}</label>
        <input type="number" id="log-plag" value="${a.pumpLagTime || 0}" min="0" max="60"></div>
    </div>
    <hr style="border-color:var(--border-subtle);margin:0">
    <div class="toggle-row">
      <div><div class="label">${t('stopValvesOnPumpStop')}</div>
      <div class="sublabel">${t('stopValvesTip')}</div></div>
      <label class="toggle"><input type="checkbox" id="sys-stop-valves" ${(a.stopValvesOnPumpStop !== undefined ? a.stopValvesOnPumpStop : settingsData.stopValvesOnPumpStop) ? 'checked' : ''}>
        <span class="toggle-slider"></span></label>
    </div>
    <div class="toggle-row">
      <div><div class="label">${t('startPumpOnValveStart')}</div>
      <div class="sublabel">${t('startPumpTip')}</div></div>
      <label class="toggle"><input type="checkbox" id="sys-start-pump" ${(a.startPumpOnValveStart !== undefined ? a.startPumpOnValveStart : settingsData.startPumpOnValveStart) ? 'checked' : ''}>
        <span class="toggle-slider"></span></label>
    </div>
    <div class="toggle-row">
      <div><div class="label">${t('synchronousWatering')}</div>
      <div class="sublabel">${t('tipSynchronousWatering')}</div></div>
      <label class="toggle"><input type="checkbox" id="sys-sync-watering" ${a.synchronousWatering ? 'checked' : ''}>
        <span class="toggle-slider"></span></label>
    </div>

    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveLogicSettings()">${ICONS.act_save} ${t('save')}</button>
    </div>`;
}
async function saveLogicSettings() {
  await apiPost('/api/settings', {
    automation: {
      channelDelay: parseInt(document.getElementById('log-chdelay').value) || 0,
      seasonalAdjust: parseInt(document.getElementById('log-season').value) || 100,
      pumpLeadTime: parseInt(document.getElementById('log-plead').value) || 0,
      pumpLagTime: parseInt(document.getElementById('log-plag').value) || 0,
      stopValvesOnPumpStop: document.getElementById('sys-stop-valves').checked,
      startPumpOnValveStart: document.getElementById('sys-start-pump').checked,
      synchronousWatering: document.getElementById('sys-sync-watering').checked
    }
  });
  toast(t('saved'), 'success');
}

// MARK: Automation settings
function renderAutomationTab() {
  const a = settingsData.automation || {};
  // Build sensor selectors for soil moisture
  const sns = settingsData.sensors || [];
  let soilOpts = `<option value="-1">${t('noSensorAvailable')}</option>`;
  sns.forEach((s, i) => {
    if (s.type === 6 || s.type === 7) soilOpts += `<option value="${i}" ${a.soilSensorIndex === i ? 'selected' : ''}>${s.name || `${t('sensorLabel')} #${i + 1}`}</option>`;
  });
  let rainOpts = `<option value="-1">${t('noSensorAvailable')}</option>`;
  sns.forEach((s, i) => {
    if (s.type === 9 || s.type === 10) rainOpts += `<option value="${i}" ${a.rainSensorIndex === i ? 'selected' : ''}>${s.name || `${t('sensorLabel')} #${i + 1}`}</option>`;
  });

  return `
    <div class="card-title" style="margin-bottom:12px;">${t('automation')}</div>
    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('autoMode')}</div><div class="sublabel">${t('tipAutoMode')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-auto" ${a.automaticMode ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('considerRain')}</div><div class="sublabel">${t('tipRain')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-rain" ${a.precipitationMode ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-group" style="margin-top:4px; margin-bottom:8px;"><label>${t('precipitationThreshold')}</label>
      <input type="number" id="aut-ramt" value="${a.precipitationAmount || 20}" step="0.5" min="0" max="100"></div>

    <hr style="border-color:var(--border-subtle);margin:16px 0 0 0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('considerForecast')}</div><div class="sublabel">${t('tipForecast')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-fc" ${a.precipitationModeForecast ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-group" style="margin-top:4px; margin-bottom:8px;"><label>${t('forecastThreshold')}</label>
      <input type="number" id="aut-fcamt" value="${a.precipitationAmountForecast || 20}" step="0.5" min="0" max="100"></div>
    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('considerForecastProbability')}</div><div class="sublabel">${t('tipForecastProbability')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-fcprob-en" ${a.precipitationProbabilityModeForecast ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-group" style="margin-top:4px; margin-bottom:8px;"><label>${t('precipitationProbabilityForecast')}</label>
      <input type="number" id="aut-fcprob" value="${a.precipitationProbabilityForecast || 50}" min="0" max="100"></div>

    <hr style="border-color:var(--border-subtle);margin:16px 0 0 0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('soilMoistureMode')}</div><div class="sublabel">${t('tipSoilMoisture')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-soil" ${a.soilMoistureMode ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-row" style="margin-top:4px">
      <div class="form-group" style="flex:1"><label>${t('soilMoistureThreshold')}</label>
        <input type="number" id="aut-soilamt" value="${a.soilMoistureThreshold || 60}" min="0" max="100"></div>
      <div class="form-group" style="flex:1"><label>Sensor ${tip('tipSensor')}</label>
        <select id="aut-soilidx">${soilOpts}</select></div>
    </div>

    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('useRainSensor')}</div><div class="sublabel">${t('tipRainSensor')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-rsuse" ${a.useRainSensor ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-row" style="margin-top:4px">
      <div class="form-group" style="flex:1"><label>${t('rainSensorThreshold')}</label>
        <input type="number" id="aut-rsthreshold" value="${a.rainSensorThreshold !== undefined ? a.rainSensorThreshold : 10}" min="0" max="100"></div>
      <div class="form-group" style="flex:1"><label>Sensor ${tip('tipSensor')}</label>
        <select id="aut-rsidx">${rainOpts}</select></div>
    </div>

    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('considerSunset')}</div><div class="sublabel">${t('tipSunset')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-sun" ${a.mentionSunset ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>

    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('frostProtection')}</div><div class="sublabel">${t('tipFrost')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-frost" ${a.frostProtection ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="form-group" style="margin-top:4px"><label>${t('frostTemperature')}</label>
      <input type="number" id="aut-frosttemp" value="${a.frostTemperature || 3}" step="0.5" min="-30" max="10"></div>
    <div class="toggle-row"><div><div class="label">${t('frostValveProtection')}</div><div class="sublabel">${t('tipFrostValve')}</div></div>
      <label class="toggle"><input type="checkbox" id="aut-frostvalve" ${a.frostValveProtection ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>

    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveAutomationSettings()">${ICONS.act_save} ${t('save')}</button>
    </div>`;
}
async function saveAutomationSettings() {
  await apiPost('/api/settings', {
    automation: {
      automaticMode: document.getElementById('aut-auto').checked,
      precipitationMode: document.getElementById('aut-rain').checked,
      precipitationAmount: parseFloat(document.getElementById('aut-ramt').value),
      precipitationModeForecast: document.getElementById('aut-fc').checked,
      precipitationProbabilityModeForecast: document.getElementById('aut-fcprob-en').checked,
      precipitationAmountForecast: parseFloat(document.getElementById('aut-fcamt').value),
      precipitationProbabilityForecast: parseInt(document.getElementById('aut-fcprob').value),
      mentionSunset: document.getElementById('aut-sun').checked,
      soilMoistureMode: document.getElementById('aut-soil').checked,
      soilMoistureThreshold: parseInt(document.getElementById('aut-soilamt').value),
      frostProtection: document.getElementById('aut-frost').checked,
      frostTemperature: parseFloat(document.getElementById('aut-frosttemp').value),
      frostValveProtection: document.getElementById('aut-frostvalve').checked,
      useRainSensor: document.getElementById('aut-rsuse').checked,
      rainSensorIndex: parseInt(document.getElementById('aut-rsidx').value),
      rainSensorThreshold: parseInt(document.getElementById('aut-rsthreshold').value),
      soilSensorIndex: parseInt(document.getElementById('aut-soilidx').value)
    }
  });
  toast(t('saved'), 'success');
}

// MARK: Network settings
const TIMEZONES = [
  { label: 'Europe/Amsterdam, Berlin, Paris, Rome, Vienna (CET/CEST)', value: 'CET-1CEST,M3.5.0/2,M10.5.0/3', iana: 'Europe/Berlin' },
  { label: 'Europe/London (GMT/BST)', value: 'GMT0BST,M3.5.0/1,M10.5.0', iana: 'Europe/London' },
  { label: 'Europe/Athens, Helsinki (EET/EEST)', value: 'EET-2EEST,M3.5.0/3,M10.5.0/4', iana: 'Europe/Athens' },
  { label: 'US/Eastern (EST/EDT)', value: 'EST5EDT,M3.2.0,M11.1.0', iana: 'America/New_York' },
  { label: 'US/Central (CST/CDT)', value: 'CST6CDT,M3.2.0,M11.1.0', iana: 'America/Chicago' },
  { label: 'US/Mountain (MST/MDT)', value: 'MST7MDT,M3.2.0,M11.1.0', iana: 'America/Denver' },
  { label: 'US/Pacific (PST/PDT)', value: 'PST8PDT,M3.2.0,M11.1.0', iana: 'America/Los_Angeles' },
  { label: 'Asia/Tokyo (JST)', value: 'JST-9', iana: 'Asia/Tokyo' },
  { label: 'Asia/Shanghai (CST)', value: 'CST-8', iana: 'Asia/Shanghai' },
  { label: 'Asia/Kolkata (IST)', value: 'IST-5:30', iana: 'Asia/Kolkata' },
  { label: 'Australia/Sydney (AEST/AEDT)', value: 'AEST-10AEDT,M10.1.0,M4.1.0/3', iana: 'Australia/Sydney' },
  { label: 'Pacific/Auckland (NZST/NZDT)', value: 'NZST-12NZDT,M9.5.0,M4.1.0/3', iana: 'Pacific/Auckland' },
];

function renderNetworkTab() {
  const net = settingsData.network || {};
  return `
    <div class="card-title" style="margin-bottom:12px;">${t('network')}</div>
    <div class="form-group"><label>${t('hostname')} ${tip('tipHostname')}</label>
      <input type="text" id="net-host" value="${net.hostname || ''}" placeholder="GardenSprinkler"></div>
    <div class="form-group"><label>AP Name</label>
      <input type="text" id="net-apname" value="${net.apName || 'GardenSprinkler-Setup'}" placeholder="GardenSprinkler-Setup"></div>
    <div class="form-group"><label>${t('apPassword') || 'AP Password'}</label>
      <div style="position:relative"><input type="password" id="net-appw" value="${net.apPassword || ''}" placeholder="Garden123!"><span onclick="togglePW('net-appw', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;" title="Toggle Password">${ICONS.act_show_pw}</span></div></div>
    <hr style="border-color:var(--border-subtle);margin:16px 0">
    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveNetworkSettings()">${ICONS.act_save} ${t('save')}</button>
    </div>
    <hr style="border-color:var(--border-subtle);margin:16px 0 20px 0">
    <div class="card-title">${t('wifi')}</div>
    <div style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:12px;">
      ${net.ssid ? `${t('wifiConnected') || 'WiFi connected'}: <strong style="color:var(--accent);">${net.ssid}</strong>` : (t('notConnected') || 'Not connected')}
    </div>
    <div class="form-group" style="margin-top:8px"><label>${t('ssid')}</label>
      <input type="text" id="wifi-ssid" placeholder="${t('setupNewWifi') || 'Set up new WiFi...'}"></div>
    <div class="form-group"><label>${t('password')}</label>
      <div style="position:relative"><input type="password" id="wifi-pw" placeholder="${t('password')}"><span onclick="togglePW('wifi-pw', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;" title="Toggle Password">${ICONS.act_show_pw}</span></div></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-primary" onclick="connectWifi()">${ICONS.status_wifi_add} ${t('connect')}</button>
      <button class="btn btn-secondary" onclick="scanWifi()">${ICONS.act_scan} ${t('scanNetworks')}</button>
    </div>`;
}
async function saveNetworkSettings() {
  await apiPost('/api/settings', {
    network: {
      hostname: document.getElementById('net-host').value,
      apName: document.getElementById('net-apname').value,
      apPassword: document.getElementById('net-appw').value
    }
  });
  toast(t('saved'), 'success'); toast(t('rebootRecommended') || 'Reboot recommended', 'info');
}
async function connectWifi() {
  const ssid = document.getElementById('wifi-ssid').value;
  if (!ssid) { toast('SSID erforderlich', 'warning'); return; }
  await apiPost('/api/settingswifi', { ssid, password: document.getElementById('wifi-pw').value });
  toast(t('saved') + ' - Reboot pending...', 'success');
}
function showWifiModal() {
  let modal = document.getElementById('wifi-modal-overlay');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'wifi-modal-overlay';
    modal.className = 'modal-overlay';
    modal.style.display = 'flex';
    modal.style.backdropFilter = 'blur(4px)';
    document.body.appendChild(modal);
  } else {
    modal.style.display = 'flex';
  }
  modal.innerHTML = `
    <div class="modal" style="max-width: 440px; width: 90%;">
      <h3 style="display:flex; align-items:center; gap:8px;">${ICONS.act_scan} <span>${t('scanNetworks') || 'WiFi Scan'}</span></h3>
      <div id="wifi-modal-body" style="margin-top: 16px; min-height: 120px; max-height: 280px; overflow-y: auto;">
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:24px 0;">
          <div class="spinner"></div>
          <span style="font-size:0.9rem; color:var(--text-secondary);">${t('scanning') || 'Scanning for networks...'}</span>
        </div>
      </div>
      <div class="modal-actions" style="margin-top: 20px; border-top: 1px solid var(--border-subtle); padding-top:12px;">
        <button class="btn btn-secondary" onclick="closeWifiModal()">${t('close') || 'Close'}</button>
      </div>
    </div>
  `;
}

function closeWifiModal() {
  const modal = document.getElementById('wifi-modal-overlay');
  if (modal) {
    modal.style.display = 'none';
  }
}

async function scanWifi() {
  showWifiModal();
  const modalBody = document.getElementById('wifi-modal-body');
  if (!modalBody) return;

  const pollScan = async () => {
    try {
      const d = await api('/api/settingswifiscan');
      if (d && d.status === 'scanning') {
        setTimeout(pollScan, 1000);
        return;
      }
      if (d && d.length > 0) {
        let listHtml = '<div style="display:flex; flex-direction:column; gap:4px;">';
        d.forEach(n => {
          const isSecure = (n.secure !== undefined ? n.secure : n.enc);
          const lockIcon = isSecure ? ICONS.status_wifi_lock : ICONS.status_wifi_unlock;
          const suffixLock = isSecure ? ` ${ICONS.lock_symbol}` : '';

          listHtml += `
            <div class="wifi-list-item" onclick="selectWifiNetwork('${n.ssid.replace(/'/g, '\\\'')}', ${isSecure})">
              <div class="wifi-list-left">
                <span style="display:inline-flex; align-items:center; justify-content:center; width:20px; height:20px; color:var(--text-secondary);">${lockIcon}</span>
                <span>${n.ssid}${suffixLock}</span>
              </div>
              <div class="wifi-list-right">
                <span>${n.rssi} dBm</span>
              </div>
            </div>
          `;
        });
        listHtml += '</div>';
        modalBody.innerHTML = listHtml;
      } else {
        modalBody.innerHTML = `<div style="color:var(--text-muted);text-align:center;padding:24px 0;">${t('noNetworks') || 'No networks found'}</div>`;
      }
    } catch (e) {
      modalBody.innerHTML = `<div style="color:var(--danger);text-align:center;padding:24px 0;">${t('scanFailed')}</div>`;
    }
  };
  pollScan();
}

window.selectWifiNetwork = function (ssid, isSecure) {
  const ssidInput = document.getElementById('wifi-ssid');
  if (ssidInput) ssidInput.value = ssid;
  closeWifiModal();
  const pwInput = document.getElementById('wifi-pw');
  if (pwInput && isSecure) pwInput.focus();
};

// MARK: Soil Moisture & Rain Sensor Calibration Tool Modal
let calibInterval = null;
let calibCurrentIndex = -1;
let calibRawCurrent = 0;
let calibMinSeen = 4095;
let calibMaxSeen = 0;
let calibWetSelected = 0;
let calibDrySelected = 4095;

function openSoilCalibrationModal(idx) {
  readSensorFormIntoData();
  const s = settingsData.sensors ? settingsData.sensors[idx] : null;
  if (!s) return;

  let dataPin = -1;
  const dataInput = document.getElementById(`sn-data-${idx}`);
  if (dataInput && dataInput.value.trim() !== '') {
    dataPin = parseInt(dataInput.value.trim(), 10);
  } else if (s && s.dataPin !== undefined) {
    dataPin = s.dataPin;
  }

  let powerPin = -1;
  if (s && s.type !== 7) {
    const pwrInput = document.getElementById(`sn-power-${idx}`);
    if (pwrInput && pwrInput.value.trim() !== '') {
      powerPin = parseInt(pwrInput.value.trim(), 10);
      if (isNaN(powerPin)) powerPin = -1;
    } else if (s.powerPin !== undefined) {
      powerPin = s.powerPin;
    }
  }
  if (isNaN(powerPin)) powerPin = -1;

  if (isNaN(dataPin) || dataPin < 0 || dataPin > 39) {
    toast(t('calibInvalidPin'), 'warning');
    return;
  }

  calibCurrentIndex = idx;
  calibMinSeen = 4095;
  calibMaxSeen = 0;
  calibRawCurrent = 0;
  calibWetSelected = parseInt(document.getElementById(`sn-soilmax-${idx}`)?.value ?? s.soilMax ?? 0);
  calibDrySelected = parseInt(document.getElementById(`sn-soilmin-${idx}`)?.value ?? s.soilMin ?? 4095);
  if (isNaN(calibWetSelected)) calibWetSelected = 0;
  if (isNaN(calibDrySelected)) calibDrySelected = 4095;

  let overlay = document.getElementById('calib-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'calib-modal-overlay';
    overlay.className = 'modal-overlay';
    overlay.style.display = 'none';
    document.body.appendChild(overlay);
  }

  const sensorName = s.name ? String(s.name) : `${t('sensorLabel') || 'Sensor'} #${idx + 1}`;
  const pinDetails = `${t('dataPin')}: GPIO ${dataPin}${powerPin >= 0 ? `, ${t('powerPin')}: GPIO ${powerPin}` : (s?.type === 7 ? ` (${t('powerConstant')})` : `, ${t('powerNotUsed')}`)}`;

  overlay.innerHTML = `
    <div class="modal" style="max-width: 620px; width: 92%; display: flex; flex-direction: column; max-height: 88vh; padding: 24px; box-sizing: border-box; overflow-y: auto;">
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px; margin-bottom: 16px;">
        <div>
          <h3 id="calib-modal-title" style="margin: 0; font-size: 1.2rem; display: inline-flex; align-items: center; gap: 8px;">
            ${ICONS.sys_calibrate} <span>${t('calibTitle') || 'Sensor Calibration'}</span>
          </h3>
          <p id="calib-sensor-subtitle" style="margin: 4px 0 0 0; font-size: 0.85rem; color: var(--text-muted);">
            ${t('sensorLabel') || 'Sensor'} #${idx + 1}: <strong>${sensorName}</strong> (${pinDetails})
          </p>
        </div>
        <button type="button" onclick="closeSoilCalibrationModal()" style="border: none; background: none; font-size: 1.4rem; cursor: pointer; color: var(--text-muted); display: inline-flex; align-items: center; justify-content: center; padding: 4px; line-height: 1;">✕</button>
      </div>

      <!-- Live ADC & Moisture Card -->
      <div style="background: var(--bg-card, rgba(255,255,255,0.04)); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 16px; margin-bottom: 16px;">
        <div class="calib-stats-bar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="calib-raw-label" style="font-weight: 600; font-size: 0.9rem; color: var(--text-muted);">${t('calibRawValue') || 'Current ADC Raw Value'}</span>
          <span class="calib-minmax-container" style="font-size: 0.85rem; color: var(--text-muted); display: inline-flex; align-items: center;">
            <span>Min: <strong id="calib-min-seen" style="color: var(--accent);">----</strong> | Max: <strong id="calib-max-seen" style="color: var(--accent);">----</strong></span>
            <button type="button" class="btn btn-secondary calib-reset-btn" onclick="resetCalibLimits()" style="margin-left: 8px; padding: 2px 8px; font-size: 0.75rem; height: 26px; display: inline-flex; align-items: center; gap: 4px; vertical-align: middle;">
              ${ICONS.act_refresh} <span>${t('calibReset') || 'Reset Min/Max'}</span>
            </button>
          </span>
        </div>

        <div class="calib-live-header" style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 10px;">
          <div id="calib-raw-display" style="font-size: 2.2rem; font-weight: bold; font-family: monospace; color: var(--accent);">----</div>
          <div class="calib-moisture-wrapper" style="text-align: right; display: flex; align-items: baseline; justify-content: flex-end;">
            <span style="font-size: 0.85rem; color: var(--text-muted); margin-right: 6px; white-space: nowrap;">${t('calibMoisturePreview') || 'Calculated Moisture'}:</span>
            <span id="calib-moisture-display" style="display: inline-block; min-width: 6ch; text-align: right; font-size: 1.6rem; font-weight: bold; font-family: monospace; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--success, #22c55e);">-- %</span>
          </div>
        </div>

        <!-- Visual Bar (0-100% Moisture) -->
        <div style="height: 10px; background: var(--bg-hover, rgba(255,255,255,0.1)); border-radius: 5px; overflow: hidden;">
          <div id="calib-progress-bar" style="height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent), var(--success, #22c55e)); transition: width 0.15s ease;"></div>
        </div>
      </div>

      <!-- Limit Controls Grid -->
      <div class="calib-limits-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div style="background: var(--bg-card, rgba(255,255,255,0.02)); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 12px;">
          <label style="display: block; font-weight: 600; font-size: 0.85rem; margin-bottom: 6px;">
            ${t('calibMinWet') || 'Wet threshold (in water / 100%)'}
          </label>
          <input type="number" id="calib-input-wet" class="form-control" style="width: 100%; box-sizing: border-box; height: 42px; font-size: 1rem; font-family: monospace;" value="${calibWetSelected}">
          <button type="button" class="btn btn-secondary" onclick="setCalibWetFromCurrent()" style="width: 100%; height: 42px; margin-top: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box;">
            ${ICONS.sys_confirm} <span>${t('calibApplyWet') || 'Set Current Value as Wet'}</span>
          </button>
        </div>

        <div style="background: var(--bg-card, rgba(255,255,255,0.02)); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 12px;">
          <label style="display: block; font-weight: 600; font-size: 0.85rem; margin-bottom: 6px;">
            ${t('calibMaxDry') || 'Dry threshold (in air / 0%)'}
          </label>
          <input type="number" id="calib-input-dry" class="form-control" style="width: 100%; box-sizing: border-box; height: 42px; font-size: 1rem; font-family: monospace;" value="${calibDrySelected}">
          <button type="button" class="btn btn-secondary" onclick="setCalibDryFromCurrent()" style="width: 100%; height: 42px; margin-top: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box;">
            ${ICONS.sys_confirm} <span>${t('calibApplyDry') || 'Set Current Value as Dry'}</span>
          </button>
        </div>
      </div>

      <!-- Instructions / Guide -->
      <div style="background: rgba(59, 130, 246, 0.08); border-left: 3px solid var(--accent); padding: 10px 14px; border-radius: 4px; margin-bottom: 20px; font-size: 0.85rem; line-height: 1.4;">
        <strong style="display: block; margin-bottom: 4px; color: var(--accent);">${t('calibInstructions') || 'Calibration Guide:'}</strong>
        <ol style="margin: 0; padding-left: 18px; color: var(--text-muted);">
          <li>${t('calibStep1') || "Hold clean sensor in dry air -> allow reading to stabilize -> 'Set Current Value as Dry'."}</li>
          <li>${t('calibStep2') || "Dip sensor into a glass of water -> allow reading to stabilize -> 'Set Current Value as Wet'."}</li>
          <li>${t('calibStep3') || "Click 'Apply & Save Values' to store calibration in ESP32."}</li>
        </ol>
      </div>

      <!-- Actions -->
      <div class="modal-actions calib-modal-actions" style="display: flex; justify-content: flex-end; gap: 12px; margin-top: auto; border-top: 1px solid var(--border-subtle); padding-top: 16px;">
        <button type="button" class="btn btn-secondary" onclick="closeSoilCalibrationModal()" style="height: 42px; display: inline-flex; align-items: center; justify-content: center; padding: 0 16px; box-sizing: border-box;">${t('cancel')}</button>
        <button type="button" class="btn btn-primary" onclick="applyCalibToForm()" style="height: 42px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 0 16px; box-sizing: border-box;">
          ${ICONS.sys_refresh_confirm} <span>${t('calibApplyBoth') || 'Apply & Save Values'}</span>
        </button>
      </div>
    </div>
  `;

  const inpWet = document.getElementById('calib-input-wet');
  if (inpWet) {
    inpWet.oninput = () => { calibWetSelected = parseInt(inpWet.value) || 0; updateCalibMoisturePreview(); };
    inpWet.onchange = inpWet.oninput;
  }

  const inpDry = document.getElementById('calib-input-dry');
  if (inpDry) {
    inpDry.oninput = () => { calibDrySelected = parseInt(inpDry.value) || 0; updateCalibMoisturePreview(); };
    inpDry.onchange = inpDry.oninput;
  }

  overlay.onclick = (e) => {
    if (e.target === overlay) closeSoilCalibrationModal();
  };

  overlay.style.display = 'flex';
  overlay.classList.add('show');

  // Start fast poll only while modal is open
  if (calibInterval) clearInterval(calibInterval);
  pollCalibrator(idx, dataPin, powerPin);
  calibInterval = setInterval(() => pollCalibrator(idx, dataPin, powerPin), 400);
}

async function pollCalibrator(idx, dataPin, powerPin) {
  const modal = document.getElementById('calib-modal-overlay');
  if (calibCurrentIndex !== idx || !modal || modal.style.display === 'none') {
    if (calibInterval) {
      clearInterval(calibInterval);
      calibInterval = null;
    }
    return;
  }
  try {
    const res = await fetch(`/api/sensors/calibrate?index=${idx}&pin=${dataPin}&powerPin=${powerPin}`);
    if (!res.ok) return;
    const d = await res.json();
    if (d && d.valid && d.raw >= 0) {
      calibRawCurrent = d.raw;
      if (calibRawCurrent < calibMinSeen) calibMinSeen = calibRawCurrent;
      if (calibRawCurrent > calibMaxSeen) calibMaxSeen = calibRawCurrent;

      const rawDisp = document.getElementById('calib-raw-display');
      if (rawDisp) rawDisp.textContent = calibRawCurrent;

      const minSeenEl = document.getElementById('calib-min-seen');
      if (minSeenEl) minSeenEl.textContent = (calibMinSeen <= 4095 && calibMinSeen >= 0) ? calibMinSeen : '----';

      const maxSeenEl = document.getElementById('calib-max-seen');
      if (maxSeenEl) maxSeenEl.textContent = (calibMaxSeen >= 0) ? calibMaxSeen : '----';

      updateCalibMoisturePreview();
    }
  } catch (e) { }
}

function updateCalibMoisturePreview() {
  const preview = document.getElementById('calib-moisture-display');
  let sMin = calibDrySelected; // Max ADC = dry
  let sMax = calibWetSelected; // Min ADC = wet
  if (sMin === sMax) sMin = sMax + 1;
  let pct = Math.round(((calibRawCurrent - sMin) / (sMax - sMin)) * 100);
  pct = Math.max(0, Math.min(100, pct));
  if (preview) preview.textContent = pct + ' %';

  const prog = document.getElementById('calib-progress-bar');
  if (prog) {
    prog.style.width = pct + '%';
  }
}

function setCalibWetFromCurrent() {
  calibWetSelected = (calibRawCurrent >= 0 && calibRawCurrent <= 4095) ? calibRawCurrent : calibMinSeen;
  const inp = document.getElementById('calib-input-wet');
  if (inp) inp.value = calibWetSelected;
  updateCalibMoisturePreview();
}

function setCalibDryFromCurrent() {
  calibDrySelected = (calibRawCurrent >= 0 && calibRawCurrent <= 4095) ? calibRawCurrent : calibMaxSeen;
  const inp = document.getElementById('calib-input-dry');
  if (inp) inp.value = calibDrySelected;
  updateCalibMoisturePreview();
}

function resetCalibLimits() {
  calibMinSeen = 4095;
  calibMaxSeen = 0;
  const minSeenEl = document.getElementById('calib-min-seen');
  if (minSeenEl) minSeenEl.textContent = '----';
  const maxSeenEl = document.getElementById('calib-max-seen');
  if (maxSeenEl) maxSeenEl.textContent = '----';
}

async function applyCalibToForm() {
  const idx = calibCurrentIndex;
  if (idx < 0) return;
  const minInp = document.getElementById(`sn-soilmin-${idx}`);
  const maxInp = document.getElementById(`sn-soilmax-${idx}`);
  if (minInp) minInp.value = calibDrySelected;
  if (maxInp) maxInp.value = calibWetSelected;

  readSensorFormIntoData();
  closeSoilCalibrationModal();
  try {
    await apiPost('/api/sensors', { sensorCount: settingsData.sensorCount, sensors: settingsData.sensors });
    toast(t('calibAppliedSuccess'), 'success');
  } catch (e) {
    toast(t('error') || 'Error', 'error');
  }
}

function closeSoilCalibrationModal() {
  if (calibInterval) {
    clearInterval(calibInterval);
    calibInterval = null;
  }
  calibCurrentIndex = -1;
  const overlay = document.getElementById('calib-modal-overlay');
  if (overlay) {
    overlay.style.display = 'none';
    overlay.classList.remove('show');
  }
}

window.closeWifiModal = closeWifiModal;
window.scanWifi = scanWifi;
window.openSoilCalibrationModal = openSoilCalibrationModal;
window.closeSoilCalibrationModal = closeSoilCalibrationModal;
window.setCalibWetFromCurrent = setCalibWetFromCurrent;
window.setCalibDryFromCurrent = setCalibDryFromCurrent;
window.resetCalibLimits = resetCalibLimits;
window.applyCalibToForm = applyCalibToForm;

// MARK: Weather settings
function renderWeatherTab() {
  const w = settingsData.weather || {};
  return `
    <div class="card-title" style="margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;">
      <span>${t('weather')}</span>
      <a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener noreferrer" style="color:var(--text-muted); font-size:1.1rem; display:inline-flex; align-items:center; transition:color 0.2s; text-decoration:none;" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'" title="Open-Meteo Documentation">
        ${ICONS.help_circle}
      </a>
    </div>
    
    <div class="toggle-row">
      <div>
        <div class="label">${t('weatherEnabled')}</div>
        <div class="sublabel">${t('tipWeatherEnabled')}</div>
      </div>
      <label class="toggle">
        <input type="checkbox" id="wth-en" ${w.enabled ? 'checked' : ''}>
        <span class="toggle-slider"></span>
      </label>
    </div>

    <div id="wth-form-body">
      <div class="toggle-row">
        <div>
          <div class="label">${t('weatherShowForecast')}</div>
          <div class="sublabel">${t('tipWeatherShowForecast')}</div>
        </div>
        <label class="toggle">
          <input type="checkbox" id="wth-show-forecast" ${w.showForecast ? 'checked' : ''}>
          <span class="toggle-slider"></span>
        </label>
      </div>

      <div class="form-group">
        <label>${t('weatherModel')} ${tip('tipWeatherModel')}</label>
        <select id="wth-model">
          <option value="best_match" ${w.weatherModel === 'best_match' ? 'selected' : ''}>Auto (Best Match)</option>
          <option value="ecmwf_ifs_hres" ${w.weatherModel === 'ecmwf_ifs_hres' ? 'selected' : ''}>ECMWF IFS HRES (9km)</option>
          <option value="ecmwf_ifs025" ${w.weatherModel === 'ecmwf_ifs025' ? 'selected' : ''}>ECMWF IFS (0.25°)</option>
          <option value="ecmwf_aifs025" ${w.weatherModel === 'ecmwf_aifs025' ? 'selected' : ''}>ECMWF AIFS (0.25° Single)</option>
          <option value="cma_grapes_global" ${w.weatherModel === 'cma_grapes_global' ? 'selected' : ''}>CMA GRAPES Global</option>
          <option value="bom_access_global" ${w.weatherModel === 'bom_access_global' ? 'selected' : ''}>BOM ACCESS Global</option>
          <option value="gfs_seamless" ${w.weatherModel === 'gfs_seamless' ? 'selected' : ''}>NCEP GFS Seamless</option>
          <option value="gfs_global" ${w.weatherModel === 'gfs_global' ? 'selected' : ''}>NCEP GFS Global (0.11°/0.25°)</option>
          <option value="gfs_hrrr" ${w.weatherModel === 'gfs_hrrr' ? 'selected' : ''}>NCEP HRRR U.S. Conus</option>
          <option value="gfs_nbm" ${w.weatherModel === 'gfs_nbm' ? 'selected' : ''}>NCEP NBM U.S. Conus</option>
          <option value="gfs_nam" ${w.weatherModel === 'gfs_nam' ? 'selected' : ''}>NCEP NAM U.S. Conus</option>
          <option value="gfs_graphcast" ${w.weatherModel === 'gfs_graphcast' ? 'selected' : ''}>NCEP GFS GraphCast</option>
          <option value="aigfs" ${w.weatherModel === 'aigfs' ? 'selected' : ''}>NCEP AIGFS 0.25°</option>
          <option value="hgefs" ${w.weatherModel === 'hgefs' ? 'selected' : ''}>NCEP HGEFS 0.25° Ensemble Mean</option>
          <option value="jma_seamless" ${w.weatherModel === 'jma_seamless' ? 'selected' : ''}>JMA Seamless</option>
          <option value="jma_msm" ${w.weatherModel === 'jma_msm' ? 'selected' : ''}>JMA MSM</option>
          <option value="jma_gsm" ${w.weatherModel === 'jma_gsm' ? 'selected' : ''}>JMA GSM</option>
          <option value="kma_seamless" ${w.weatherModel === 'kma_seamless' ? 'selected' : ''}>KMA Seamless</option>
          <option value="kma_ldps" ${w.weatherModel === 'kma_ldps' ? 'selected' : ''}>KMA LDPS</option>
          <option value="kma_gdps" ${w.weatherModel === 'kma_gdps' ? 'selected' : ''}>KMA GDPS</option>
          <option value="icon_seamless" ${w.weatherModel === 'icon_seamless' ? 'selected' : ''}>DWD ICON Seamless</option>
          <option value="icon_global" ${w.weatherModel === 'icon_global' ? 'selected' : ''}>DWD ICON Global</option>
          <option value="icon_eu" ${w.weatherModel === 'icon_eu' ? 'selected' : ''}>DWD ICON EU</option>
          <option value="icon_d2" ${w.weatherModel === 'icon_d2' ? 'selected' : ''}>DWD ICON D2</option>
          <option value="gem_seamless" ${w.weatherModel === 'gem_seamless' ? 'selected' : ''}>GEM Seamless</option>
          <option value="gem_global" ${w.weatherModel === 'gem_global' ? 'selected' : ''}>GEM Global</option>
          <option value="gem_regional" ${w.weatherModel === 'gem_regional' ? 'selected' : ''}>GEM Regional</option>
          <option value="gem_hrdps_continental" ${w.weatherModel === 'gem_hrdps_continental' ? 'selected' : ''}>GEM HRDPS Continental</option>
          <option value="gem_hrdps_west" ${w.weatherModel === 'gem_hrdps_west' ? 'selected' : ''}>GEM HRDPS West</option>
          <option value="meteofrance_seamless" ${w.weatherModel === 'meteofrance_seamless' ? 'selected' : ''}>Météo-France Seamless</option>
          <option value="meteofrance_arpege_world" ${w.weatherModel === 'meteofrance_arpege_world' ? 'selected' : ''}>Météo-France ARPEGE World</option>
          <option value="meteofrance_arpege_europe" ${w.weatherModel === 'meteofrance_arpege_europe' ? 'selected' : ''}>Météo-France ARPEGE Europe</option>
          <option value="meteofrance_arome_france" ${w.weatherModel === 'meteofrance_arome_france' ? 'selected' : ''}>Météo-France AROME France</option>
          <option value="meteofrance_arome_france_hd" ${w.weatherModel === 'meteofrance_arome_france_hd' ? 'selected' : ''}>Météo-France AROME France HD</option>
          <option value="italiameteo_arpae_icon_2i" ${w.weatherModel === 'italiameteo_arpae_icon_2i' ? 'selected' : ''}>ItaliaMeteo ARPAE ICON 2I</option>
          <option value="metno_nordic_seamless" ${w.weatherModel === 'metno_nordic_seamless' ? 'selected' : ''}>MET Norway Nordic Seamless (with ECMWF)</option>
          <option value="metno_nordic" ${w.weatherModel === 'metno_nordic' ? 'selected' : ''}>MET Norway Nordic</option>
          <option value="knmi_seamless" ${w.weatherModel === 'knmi_seamless' ? 'selected' : ''}>KNMI Seamless (with ECMWF)</option>
          <option value="knmi_harmonie_arome_europe" ${w.weatherModel === 'knmi_harmonie_arome_europe' ? 'selected' : ''}>KNMI Harmonie AROME Europe</option>
          <option value="knmi_harmonie_arome_netherlands" ${w.weatherModel === 'knmi_harmonie_arome_netherlands' ? 'selected' : ''}>KNMI Harmonie AROME Netherlands</option>
          <option value="dmi_seamless" ${w.weatherModel === 'dmi_seamless' ? 'selected' : ''}>DMI Seamless (with ECMWF)</option>
          <option value="dmi_harmonie_arome_europe" ${w.weatherModel === 'dmi_harmonie_arome_europe' ? 'selected' : ''}>DMI Harmonie AROME Europe</option>
          <option value="ukmo_seamless" ${w.weatherModel === 'ukmo_seamless' ? 'selected' : ''}>UK Met Office Seamless</option>
          <option value="ukmo_global_10km" ${w.weatherModel === 'ukmo_global_10km' ? 'selected' : ''}>UK Met Office Global 10km</option>
          <option value="ukmo_uk_2km" ${w.weatherModel === 'ukmo_uk_2km' ? 'selected' : ''}>UK Met Office UK 2km</option>
          <option value="meteoswiss_seamless" ${w.weatherModel === 'meteoswiss_seamless' ? 'selected' : ''}>MeteoSwiss ICON Seamless</option>
          <option value="meteoswiss_icon_ch1" ${w.weatherModel === 'meteoswiss_icon_ch1' ? 'selected' : ''}>MeteoSwiss ICON CH1</option>
          <option value="meteoswiss_icon_ch2" ${w.weatherModel === 'meteoswiss_icon_ch2' ? 'selected' : ''}>MeteoSwiss ICON CH2</option>
          <option value="geosphere_seamless" ${w.weatherModel === 'geosphere_seamless' ? 'selected' : ''}>GeoSphere Seamless (with ECMWF)</option>
          <option value="geosphere_arome_austria" ${w.weatherModel === 'geosphere_arome_austria' ? 'selected' : ''}>GeoSphere AROME Austria</option>
        </select>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1"><label>${t('latitude')}</label>
          <input type="number" id="wth-lat" value="${w.latitude || ''}" step="0.0001" min="-90" max="90"></div>
        <div class="form-group" style="flex:1"><label>${t('longitude')}</label>
          <input type="number" id="wth-lon" value="${w.longitude || ''}" step="0.0001" min="-180" max="180"></div>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1"><label>${t('durationPast')}</label>
          <input type="number" id="wth-past" value="${w.durationPast || 24}" min="0" max="48"></div>
        <div class="form-group" style="flex:1"><label>${t('durationForecast')}</label>
          <input type="number" id="wth-fc" value="${w.durationForecast || 24}" min="0" max="48"></div>
      </div>
    </div>
    <hr style="border-color:var(--border-subtle);margin:0 0 16px 0">
    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveWeatherSettings()">${ICONS.act_save} ${t('save')}</button>
      <button class="btn btn-secondary" onclick="refreshWeather(this)"><span class="spin-icon" style="display:inline-block; line-height:0; margin-right:6px; vertical-align:middle;">${ICONS.act_refresh}</span>${t('refreshWeather')}</button>
    </div>`;
}
async function saveWeatherSettings() {
  await apiPost('/api/settings', {
    weather: {
      enabled: document.getElementById('wth-en').checked,
      showForecast: document.getElementById('wth-show-forecast').checked,
      weatherChannel: 'open-meteo',
      weatherModel: document.getElementById('wth-model').value,
      apiKey: '',
      latitude: parseFloat(document.getElementById('wth-lat').value),
      longitude: parseFloat(document.getElementById('wth-lon').value),
      durationPast: parseInt(document.getElementById('wth-past').value),
      durationForecast: parseInt(document.getElementById('wth-fc').value)
    }
  });
  toast(t('saved'), 'success');
}
async function refreshWeather(btn) {
  let spinIcon = null;
  if (btn) {
    spinIcon = btn.querySelector('.spin-icon');
    if (spinIcon) {
      spinIcon.style.animation = 'spin 0.8s linear infinite';
    }
    btn.disabled = true;
  }
  try {
    await api('/api/weatherrefresh');
    toast(t('refreshWeather') + ' ' + ICONS.act_refresh, 'success');
  } catch (err) {
    // Error is handled inside api() displaying toast
  } finally {
    if (btn) {
      btn.disabled = false;
      if (spinIcon) {
        spinIcon.style.animation = '';
      }
    }
  }
  if (currentSection === 'dashboard') {
    loadDashboard();
  }
}

// MARK: Restrictions settings
function renderRestrictionsTab() {
  const a = settingsData.automation || {};
  const sns = settingsData.sensors || [];
  const tempCapableIndices = [];
  for (let i = 0; i < sns.length; i++) {
    const s = sns[i];
    if (s.enabled && [1, 2, 3, 4, 5, 8].includes(s.type)) {
      tempCapableIndices.push({ index: i, name: s.name || `${t('sensorLabel')} #${i + 1}` });
    }
  }
  let h = `
      <div class="card-title" style="margin-bottom:12px;">${t('waterRestrictionsTitle')}</div>
      <div class="toggle-row">
        <div><div class="label">${t('waterRestrictionEnable')}</div>
        <div class="sublabel">${t('tipWaterRestriction')}</div></div>
        <label class="toggle"><input type="checkbox" id="wr-enabled" onchange="settingsData.automation.waterRestrictionEnabled=this.checked" ${a.waterRestrictionEnabled ? 'checked' : ''}>
          <span class="toggle-slider"></span></label>
      </div>
      <div class="toggle-row">
        <div><div class="label">${t('waterRestrictionWarnManual')}</div>
        <div class="sublabel">${t('tipWaterRestrictionWarnManual')}</div></div>
        <label class="toggle"><input type="checkbox" id="wr-warn-manual" onchange="settingsData.automation.waterRestrictionWarnManual=this.checked" ${a.waterRestrictionWarnManual ? 'checked' : ''}>
          <span class="toggle-slider"></span></label>
      </div>
      <div class="form-group" style="margin-top:8px">
        <label>${t('waterRestrictionBehavior')}</label>
        <select onchange="settingsData.automation.waterRestrictionAbortActive=(this.value==='true')">
          <option value="true" ${a.waterRestrictionAbortActive !== false ? 'selected' : ''}>${t('waterRestrictionAbort')}</option>
          <option value="false" ${a.waterRestrictionAbortActive === false ? 'selected' : ''}>${t('waterRestrictionFinish')}</option>
        </select>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1">
          <label>${t('waterRestrictionStartHour')}</label>
          <input type="time" value="${formatHHMM(a.waterRestrictionStartTime !== undefined ? a.waterRestrictionStartTime : 1100)}" onchange="settingsData.automation.waterRestrictionStartTime=parseHHMM(this.value)">
        </div>
        <div class="form-group" style="flex:1">
          <label>${t('waterRestrictionEndHour')}</label>
          <input type="time" value="${formatHHMM(a.waterRestrictionEndTime !== undefined ? a.waterRestrictionEndTime : 1700)}" onchange="settingsData.automation.waterRestrictionEndTime=parseHHMM(this.value)">
        </div>
      </div>
      <div class="form-group">
        <label>${t('waterRestrictionTempThreshold')}</label>
        <input type="number" step="0.1" value="${a.waterRestrictionTempThreshold || 27.0}" min="0" max="50" onchange="settingsData.automation.waterRestrictionTempThreshold=parseFloat(this.value)">
      </div>
      <div class="form-group">
        <label>${t('waterRestrictionTempSource')}</label>
        <select onchange="settingsData.automation.waterRestrictionTempSource=parseInt(this.value)">
          <option value="-1" ${a.waterRestrictionTempSource === -1 || a.waterRestrictionTempSource === undefined ? 'selected' : ''}>${t('tempSourceAuto')}</option>
          <option value="-2" ${a.waterRestrictionTempSource === -2 ? 'selected' : ''}>${t('tempSourceWeather')}</option>
          ${tempCapableIndices.map(item => `
            <option value="${item.index}" ${a.waterRestrictionTempSource === item.index ? 'selected' : ''}>${t('tempSourceSensor')}: ${item.name}</option>
          `).join('')}
        </select>
      </div>
      <hr style="border-color:var(--border-subtle);margin:0 0 16px 0">
      <button class="btn btn-primary" onclick="apiPost('/api/settings', { automation: settingsData.automation }); toast(t('saved'), 'success');">${ICONS.act_save} ${t('save')}</button>
`;
  return h;
}

// MARK: MQTT settings
function renderMqttTab() {
  const m = settingsData.mqtt || {};
  return `
    <div class="card-title" style="margin-bottom:12px;">${t('mqtt')}</div>
    <div class="toggle-row" style="border-bottom:none"><div><div class="label">${t('mqttEnabled')}</div><div class="sublabel">${t('tipMqtt')}</div></div>
      <label class="toggle"><input type="checkbox" id="mqtt-en" ${m.enabled ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <hr style="border-color:var(--border-subtle);margin:0">

    <div style="margin:8px 0;font-size:0.8rem;color:${m.connected ? 'var(--accent)' : 'var(--text-muted)'}">
      <span class="status-flex">${m.connected ? ICONS.status_enabled : ICONS.status_disconnected}<span>${m.connected ? t('mqttConnected') : t('mqttDisconnected')}</span></span></div>
    <div class="form-group"><label>${t('mqttServer')}</label>
      <input type="text" id="mqtt-server" value="${m.server || ''}"></div>
    <div class="form-row">
      <div class="form-group" style="flex:1"><label>${t('mqttPort')}</label>
        <input type="number" id="mqtt-port" value="${m.port || 1883}"></div>
      <div class="form-group" style="flex:1"><label>${t('mqttTopic')}</label>
        <input type="text" id="mqtt-topic" value="${m.topicPrefix || 'garden/sprinkler'}"></div>
    </div>
    <div class="form-row">
      <div class="form-group" style="flex:1"><label>${t('mqttUser')}</label>
        <input type="text" id="mqtt-user" value="${m.user || ''}"></div>
      <div class="form-group" style="flex:1"><label>${t('mqttPassword')}</label>
        <div style="position:relative"><input type="password" id="mqtt-pw" value=""><span onclick="togglePW('mqtt-pw', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;" title="Toggle Password">${ICONS.act_show_pw}</span></div></div>
    </div>
    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row"><div><div class="label">${t('mqttHA')}</div><div class="sublabel">${t('tipMqttHA')}</div></div>
      <label class="toggle"><input type="checkbox" id="mqtt-ha" ${m.homeAssistantDiscovery ? 'checked' : ''}>
        <span class="toggle-slider"></span></label></div>
    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveMqttSettings()">${ICONS.act_save} ${t('save')}</button>
    </div>`;
}
async function saveMqttSettings() {
  const d = {
    mqtt: {
      enabled: document.getElementById('mqtt-en').checked, server: document.getElementById('mqtt-server').value,
      port: parseInt(document.getElementById('mqtt-port').value), user: document.getElementById('mqtt-user').value,
      topicPrefix: document.getElementById('mqtt-topic').value, homeAssistantDiscovery: document.getElementById('mqtt-ha').checked
    }
  };
  const pw = document.getElementById('mqtt-pw').value; if (pw) d.mqtt.password = pw;
  await apiPost('/api/settings', d); toast(t('saved'), 'success');
}

// MARK: System settings
function renderSystemSettingsTab() {
  const sys = settingsData.sys || {};
  const net = settingsData.network || {};
  const rebootTimeVal = sys.autoRebootTime !== undefined ? sys.autoRebootTime : 300;
  const hour = Math.floor(rebootTimeVal / 100);
  const minute = rebootTimeVal % 100;
  const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  const curTz = sys.timezone !== undefined ? sys.timezone : (net.timezone || '');
  const isCustom = !TIMEZONES.some(tz => tz.value === curTz);
  let tzOpts = TIMEZONES.map(tz => `<option value="${tz.value}" ${tz.value === curTz ? 'selected' : ''}>${tz.label}</option>`).join('');
  tzOpts += `<option value="__custom__" ${isCustom ? 'selected' : ''}>⌨ ${t('customTz')}</option>`;

  return `
    <div class="card-title" style="margin-bottom:12px;">${t('system')}</div>
    <div class="form-group"><label>${t('appName') || 'App Name'}</label>
      <input type="text" id="net-appname" value="${(sys.appName !== undefined ? sys.appName : net.appName) || ''}" placeholder="GardenSprinkler"></div>
    <hr style="border-color:var(--border-subtle);margin:0">
    <div class="toggle-row" style="border-bottom:none;">
      <div>
        <div class="label">${t('offlineMode')}</div>
        <div class="sublabel">${t('tipOfflineMode')}</div>
      </div>
      <label class="toggle"><input type="checkbox" id="net-offline" ${(sys.offlineMode !== undefined ? sys.offlineMode : net.offlineMode) ? 'checked' : ''}>
        <span class="toggle-slider"></span></label>
    </div>

    <hr style="border-color:var(--border-subtle);margin:0 0 8px 0">
    
    <div class="form-group"><label>${t('ntpServer')} ${tip('tipNtp')}</label>
      <input type="text" id="net-ntp" value="${(sys.ntpServer !== undefined ? sys.ntpServer : net.ntpServer) || ''}" placeholder="pool.ntp.org, time.nist.gov"></div>
    <div class="form-group"><label>${t('timezone')} ${tip('tipTimezone')}</label>
      <select id="net-tz-sel" onchange="document.getElementById('net-tz-custom').style.display=this.value==='__custom__'?'block':'none'">
        ${tzOpts}
      </select>
      <input type="text" id="net-tz-custom" value="${isCustom ? curTz : ''}" placeholder="${lang === 'de' ? 'z.B. CET-1CEST,M3.5.0/2,M10.5.0/3' : 'e.g. CET-1CEST,M3.5.0/2,M10.5.0/3'}"
        style="margin-top:6px;display:${isCustom ? 'block' : 'none'}"></div>
    
    <div class="toggle-row" style="border-bottom:none; align-items:center;">
      <div>
        <div class="label">${t('syncTime')}</div>
        <div class="sublabel">${t('syncTimeTip')}</div>
      </div>
      <button class="btn btn-secondary" type="button" onclick="syncClock()">${ICONS.act_refresh} <span>${t('syncTimeBtn')}</span></button>
    </div>
    
    <hr style="border-color:var(--border-subtle);margin:0 0 8px 0">

    <div class="form-group"><label>${t('maxLogEntries')} ${tip('tipMaxLogEntries')}</label>
      <input type="number" id="sys-max-log" value="${sys.maxLogEntries !== undefined ? sys.maxLogEntries : 20}" min="1" max="60"></div>

    <hr style="border-color:var(--border-subtle);margin:16px 0 2px 0">

    <div class="toggle-row" style="border-bottom:none;">
      <div>
        <div class="label">${t('buttonLock')}</div>
        <div class="sublabel">${t('tipButtonLock')}</div>
      </div>
      <label class="toggle">
        <input type="checkbox" id="sys-button-lock" ${sys.buttonLock ? 'checked' : ''}>
        <span class="toggle-slider"></span>
      </label>
    </div>

    <hr style="border-color:var(--border-subtle);margin:0">

    <div class="toggle-row" style="border-bottom:none;">
      <div>
        <div class="label">${t('statusLedEnabled')}</div>
        <div class="sublabel">${t('tipStatusLedEnabled')}</div>
      </div>
      <label class="toggle">
        <input type="checkbox" id="sys-status-led-en" ${sys.statusLedEnabled !== false ? 'checked' : ''} onchange="document.getElementById('sys-status-led-pin-group').style.display=this.checked?'block':'none'">
        <span class="toggle-slider"></span>
      </label>
    </div>

    <div class="form-group" id="sys-status-led-pin-group" style="margin-top:8px;display:${sys.statusLedEnabled !== false ? 'block' : 'none'}">
      <label>${t('statusLedPin')}</label>
      <input type="number" id="sys-status-led-pin" class="form-control" value="${sys.statusLedPin !== undefined ? sys.statusLedPin : 2}" min="0" max="39">
    </div>

    <hr style="border-color:var(--border-subtle);margin:0">
    
    <div class="toggle-row" style="border-bottom:none">
      <div>
        <div class="label">${t('autoRebootEnabled')}</div>
        <div class="sublabel">${t('tipAutoReboot')}</div>
      </div>
      <label class="toggle">
        <input type="checkbox" id="sys-reboot-en" ${sys.autoRebootEnabled ? 'checked' : ''}>
        <span class="toggle-slider"></span>
      </label>
    </div>

    <div class="form-group" style="margin-top:8px;">
      <label>${t('autoRebootHour')}</label>
      <input type="time" id="sys-reboot-time" class="form-control" value="${timeStr}">
    </div>

    <hr style="border-color:var(--border-subtle);margin:16px 0">
    <div class="settings-actions">
      <button class="btn btn-primary" onclick="saveSystemSettings()">${ICONS.act_save} ${t('save')}</button>
    </div>
  `;
}

async function saveSystemSettings() {
  const timeInput = document.getElementById('sys-reboot-time').value;
  let timeVal = 300;
  if (timeInput) {
    const parts = timeInput.split(':');
    if (parts.length === 2) {
      const h = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      if (!isNaN(h) && !isNaN(m)) {
        timeVal = h * 100 + m;
      }
    }
  }
  const sel = document.getElementById('net-tz-sel').value;
  const tz = sel === '__custom__' ? document.getElementById('net-tz-custom').value : sel;

  await apiPost('/api/settings', {
    sys: {
      autoRebootEnabled: document.getElementById('sys-reboot-en').checked,
      autoRebootTime: timeVal,
      maxLogEntries: parseInt(document.getElementById('sys-max-log').value) || 20,
      buttonLock: document.getElementById('sys-button-lock').checked,
      statusLedEnabled: document.getElementById('sys-status-led-en').checked,
      statusLedPin: isNaN(parseInt(document.getElementById('sys-status-led-pin').value)) ? 2 : parseInt(document.getElementById('sys-status-led-pin').value),
      offlineMode: document.getElementById('net-offline').checked,
      appName: document.getElementById('net-appname').value,
      ntpServer: document.getElementById('net-ntp').value,
      timezone: tz
    }
  });
  toast(t('saved'), 'success');
}

// MARK: Log tab
async function loadLog() {
  try { const d = await api('/api/log'); renderLog(d); } catch (e) { }
}
function renderLog(d) {
  const el = document.getElementById('section-log'); if (!el) return;
  const showClearBtn = d.entries && d.entries.length > 0;
  let html = `<div class="page-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
    <div>
      <h2>${ICONS.nav_log} <span>${t('log')}</span></h2>
      <div class="subtitle" style="margin-top:4px">${t('logSubtitle').replace('{count}', d.count || 0)}</div>
    </div>
    ${showClearBtn ? `<button class="btn btn-danger" onclick="clearLog()" style="display:inline-flex; align-items:center; gap:6px;">${ICONS.act_delete} <span>${t('clearLog')}</span></button>` : ''}
  </div>`;
  if (!d.entries || d.entries.length === 0) {
    html += `<div class="card"><div class="log-empty" style="display:flex; flex-direction:column; align-items:center; gap:8px; justify-content:center;">${ICONS.empty_log} <span>${t('noLogEntries')}</span></div></div>`;
  } else {
    html += `<div class="card"><div class="table-wrapper" style="max-height:600px;overflow-y:auto;"><table class="log-table">
      <thead><tr>
        <th>${t('logDate')}</th>
        <th>${t('logChannel')}</th>
        <th class="col-desktop">${t('logStart')}</th>
        <th class="col-desktop">${t('logEnd')}</th>
        <th class="col-mobile">${t('time')}</th>
        <th>${t('logDuration')}</th>
        <th>${t('logOrigin')}</th>
      </tr></thead><tbody>`;
    [...d.entries].reverse().forEach(e => {
      const ds = String(e.date);
      const dateStr = ds.length === 8 ? `${ds.substring(6, 8)}.${ds.substring(4, 6)}.${ds.substring(0, 4)}` : ds;
      const dateShort = ds.length === 8 ? `${ds.substring(6, 8)}.${ds.substring(4, 6)}.` : ds;
      const originBadge = formatLogOriginBadge(e.origin);

      let channelName = e.channel;
      if (channelName === 'EMERGENCY_ACT') channelName = t('emergencyAct') || 'Emergency Stop (Active)';
      else if (channelName === 'EMERGENCY_REL') channelName = t('emergencyRel') || 'Emergency Stop (Released)';

      let durationStr = `${e.duration} ${t('min')}`;
      let endTimeStr = e.end;
      let timeMobile = `${e.start} - ${endTimeStr}`;
      if (e.channel === 'EMERGENCY_ACT' || e.channel === 'EMERGENCY_REL') {
        durationStr = '—';
        endTimeStr = '—';
        timeMobile = e.start;
      }
      html += `<tr>
        <td><span class="log-date-full">${dateStr}</span><span class="log-date-short">${dateShort}</span></td>
        <td>${channelName}</td>
        <td class="col-desktop">${e.start}</td>
        <td class="col-desktop">${endTimeStr}</td>
        <td class="col-mobile" style="white-space:nowrap">${timeMobile}</td>
        <td>${durationStr}</td>
        <td>${originBadge}</td>
      </tr>`;
    });
    html += '</tbody></table></div></div>';
  }
  el.innerHTML = html;
}
async function clearLog() {
  const confirmed = await customConfirm(t('clearLogConfirmTitle'), t('clearLogConfirmText'));
  if (!confirmed) return;
  try {
    const res = await apiPost('/api/log/clear');
    if (res.status === 'ok' || res.success) {
      toast(t('saved'), 'success');
      loadLog();
    } else {
      toast(t('error'), 'error');
    }
  } catch (e) {
    toast(t('error'), 'error');
  }
}

// MARK: System tab
async function loadSystem() { try { const d = await api('/api/system'); renderSystem(d); } catch (e) { } }
function renderSystem(s) {
  const el = document.getElementById('section-system'); if (!el) return;
  el.innerHTML = `
    <div class="page-header"><h2>${ICONS.nav_system} <span>${t('system')}</span></h2></div>
    <div class="grid-2">
      <div class="card"><div class="card-title">ESP32 Info</div>
        <table style="margin-top:12px">
          <tr><td>${t('ip')}</td><td>${s.ip || ''}</td></tr>
          <tr><td>${t('subnet')}</td><td>${s.subnet || ''}</td></tr>
          <tr><td>${t('gateway')}</td><td>${s.gateway || ''}</td></tr>
          <tr><td>${t('macAddr')}</td><td>${s.mac || ''}</td></tr>
          <tr><td>${t('hostname')}</td><td>${s.hostname || ''}</td></tr>
          <tr><td>AP Name</td><td>${s.apName || ''}</td></tr>
          <tr><td>${t('ssid')}</td><td>${s.ssid || ''}</td></tr>
          <tr><td>${t('signal')}</td><td>${s.rssi || ''} dBm</td></tr>
          <tr><td>${t('chipModel')}</td><td>${s.chipModel || ''}</td></tr>
          <tr><td>${t('cpuFreq')}</td><td>${s.cpuFreq || ''} MHz</td></tr>
          <tr><td>${t('cpuTemp')}</td><td>${s.cpuTemp ? s.cpuTemp.toFixed(1) : '—'} °C</td></tr>
          <tr><td>${t('uptime')}</td><td>${s.uptime || ''}</td></tr>
          <tr><td>${t('resetReasonLabel')}</td><td>${t('rr_' + s.resetReason) || s.resetReason || '—'}</td></tr>
          <tr><td>${t('freeHeap')}</td><td>${s.freeHeap || 0} KB / ${s.heapSize || 0} KB (Max Block: ${s.maxAllocHeap || 0} KB)</td></tr>
          <tr><td>${t('minFreeHeap')}</td><td>${s.minFreeHeap || 0} KB</td></tr>
          <tr><td>${t('flashSize')}</td><td>${s.flashSize || 0} KB (${s.flashSpeed || 0} MHz, ${s.flashMode || ''})</td></tr>
          <tr><td>${t('filesystem')}</td><td>${s.fsUsed || ''}/${s.fsTotal || ''} KB</td></tr>
          <tr><td>MQTT</td><td><span class="status-flex">${s.mqttConnected ? ICONS.status_enabled : ICONS.status_disconnected}<span>${s.mqttConnected ? t('mqttConnected') : t('mqttDisconnected')}</span></span></td></tr>
        </table></div>
      <div class="card"><div class="card-title">${t('actions')}</div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">
          <a href="/download" class="btn btn-secondary">${ICONS.act_download} ${t('downloadConfig')}</a>
          <div class="form-group" style="margin-bottom:0;"><label>${t('uploadConfig')}</label>
            <div style="position:relative; margin-top:4px;">
              <input type="file" id="config-upload" accept=".json" style="display:none" onchange="document.getElementById('file-upload-name').textContent = this.files[0] ? this.files[0].name : t('selectFile')">
              <label for="config-upload" class="btn btn-secondary btn-block" style="border-style:dashed; border-width:2px; border-color:var(--accent); background:rgba(82,183,136,0.05); cursor:pointer; font-weight:500;">
                ${ICONS.config_keyboard} <span id="file-upload-name">${t('selectFile')}</span>
              </label>
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:12px" onclick="uploadConfig()">${ICONS.act_upload} ${t('uploadConfig')}</button></div>
          <hr style="border-color:var(--border-subtle); margin:0;">
          <button class="btn btn-secondary" onclick="showSection('serial')">${ICONS.act_webserial} ${t('webserial')}</button>
          <button class="btn btn-secondary" onclick="showPinmapModal()">${ICONS.act_pinmap} ${t('pinmap')}</button>
          <a href="/update" class="btn btn-secondary">${ICONS.act_ota} OTA Update</a>
          <hr style="border-color:var(--border-subtle); margin:0;">
          <button class="btn btn-secondary" onclick="confirmRestart()">${ICONS.act_restart} ${t('restart')}</button>
          <button class="btn btn-danger" onclick="confirmReset()">${ICONS.act_reset} ${t('reset')}</button>
        </div></div>
    </div>
    <div class="card credits-card" style="margin-top:16px; background: linear-gradient(135deg, rgba(82,183,136,0.08) 0%, rgba(82,183,136,0.03) 100%); border-color: rgba(82,183,136,0.25);">
      <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
        <div style="width:52px; height:52px; border-radius:14px; background:linear-gradient(135deg,var(--accent),var(--accent-hover)); display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 4px 16px rgba(82,183,136,0.35);">
          ${ICONS.sys_code}
        </div>
        <div style="flex:1; min-width:160px;">
          <div style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.6px; margin-bottom:4px;">${t('builtBy')}</div>
          <div style="font-size:1.1rem; font-weight:700; color:var(--text-primary); letter-spacing:-0.2px;">CodeDevMLH</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:3px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span>ESP32 Garden Sprinkler System &middot; 2026</span>
            ${s && s.version ? `<span style="display:inline-flex; align-items:center; gap:4px; padding:2px 8px; border-radius:20px; background:var(--accent-dim); color:var(--accent); font-size:0.72rem; font-weight:600;">v${s.version}</span>` : ''}
          </div>
          <div style="font-size:0.72rem; color:var(--text-muted); margin-top:5px; display:flex; align-items:center; gap:5px;">
            ${ICONS.sys_license}
            ${t('creditsLicense')}
          </div>
        </div>
        <a class="btn github-btn" href="https://github.com/CodeDevMLH/ESP32-GardenSprinklerSystem" target="_blank" rel="noopener noreferrer">
          ${ICONS.sys_github}
          <span>${t('creditsViewSource')}</span>
        </a>
      </div>
    </div>`;
}
// MARK: Config Diff & Safe Import Validation (Option 4)
window._pendingConfigFile = null;
window._pendingConfigJson = null;

async function uploadConfig() {
  const f = document.getElementById('config-upload').files[0];
  if (!f) {
    toast(t('selectFile') || 'Please select a file', 'warning');
    return;
  }
  const reader = new FileReader();
  reader.onload = async function (e) {
    try {
      const newCfg = JSON.parse(e.target.result);
      if (!newCfg || typeof newCfg !== 'object') {
        throw new Error('Not an object');
      }
      if (!newCfg.channels && !newCfg.sys && !newCfg.network && !newCfg.version) {
        toast(t('invalidConfigFile') || 'Invalid configuration file', 'error');
        return;
      }
      showConfigDiffModal(newCfg, f);
    } catch (err) {
      toast((t('invalidConfigFile') || 'Invalid configuration file') + ': ' + err.message, 'error');
    }
  };
  reader.readAsText(f);
}

async function showConfigDiffModal(newCfg, file) {
  window._pendingConfigFile = file;
  window._pendingConfigJson = newCfg;

  let modal = document.getElementById('config-diff-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'config-diff-modal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal" style="max-width: 680px; width: 95%; max-height: 85vh; display: flex; flex-direction: column;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <h3 id="config-diff-title" style="display: flex; align-items: center; gap: 8px; margin: 0;"></h3>
          <button onclick="closeConfigDiffModal()" style="border:none; background:none; font-size:1.3rem; cursor:pointer; color:var(--text-muted);">&times;</button>
        </div>
        <div id="config-diff-subtitle" style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 12px;"></div>
        <div id="config-diff-body" style="overflow-y: auto; flex: 1; margin: 8px 0; padding-right: 4px;"></div>
        <div class="modal-actions" style="margin-top: 12px; display: flex; gap: 8px;">
          <button id="config-diff-btn-cancel" class="btn btn-secondary" style="flex: 1;" onclick="closeConfigDiffModal()"></button>
          <button id="config-diff-btn-apply" class="btn btn-primary" style="flex: 1;" onclick="applyUploadedConfig()"></button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  // Title and subtitle
  document.getElementById('config-diff-title').innerHTML = `${ICONS.act_upload} <span>${t('configDiffTitle') || 'Configuration Diff & Validation'}</span>`;
  document.getElementById('config-diff-subtitle').textContent = (t('configDiffSubtitle') || 'Review all changes before applying:') + ` (${file.name})`;
  document.getElementById('config-diff-btn-cancel').textContent = t('cancel') || 'Cancel';
  document.getElementById('config-diff-btn-apply').textContent = t('configDiffApply') || 'Apply Configuration';

  // Pin Safety Analysis
  const warnings = [];
  const FLASH_PINS = [6, 7, 8, 9, 10, 11];
  const INPUT_ONLY_PINS = [34, 35, 36, 39];
  const pinUsages = {};

  const registerPin = (pin, purpose, isOutput = false) => {
    if (pin === undefined || pin === null || pin < 0) return;
    if (FLASH_PINS.includes(pin)) {
      warnings.push(`GPIO ${pin} (${purpose}): ${t('flashPinWarningText') || 'SPI Flash Pin'}`);
    }
    if (isOutput && INPUT_ONLY_PINS.includes(pin)) {
      warnings.push(`GPIO ${pin} (${purpose}): ${t('inputOnlyPinWarningText') || 'Input-Only Pin used as output'}`);
    }
    if (!pinUsages[pin]) pinUsages[pin] = [];
    pinUsages[pin].push(purpose);
  };

  if (newCfg.sys && newCfg.sys.statusLedEnabled) {
    registerPin(newCfg.sys.statusLedPin, 'Status LED', true);
  }
  if (newCfg.flow && newCfg.flow.enabled) {
    registerPin(newCfg.flow.pin, 'Flow Sensor', false);
  }
  if (Array.isArray(newCfg.channels)) {
    newCfg.channels.forEach((ch, idx) => {
      const name = ch.name || ('Channel ' + (idx + 1));
      if (ch.relayPin >= 0) registerPin(ch.relayPin, `${name} Relay`, true);
      if (ch.buttonPin >= 0) registerPin(ch.buttonPin, `${name} Button`, false);
      if (ch.ledPin >= 0) registerPin(ch.ledPin, `${name} LED`, true);
    });
  }
  if (Array.isArray(newCfg.sensors)) {
    newCfg.sensors.forEach((s, idx) => {
      if (s.enabled) {
        const name = s.name || ('Sensor ' + (idx + 1));
        if (s.dataPin >= 0) registerPin(s.dataPin, `${name} Data`, false);
        if (s.powerPin >= 0) registerPin(s.powerPin, `${name} Power`, true);
      }
    });
  }

  for (const [p, list] of Object.entries(pinUsages)) {
    if (list.length > 1) {
      warnings.push(`${t('duplicatePinWarningText') || 'Duplicate Pin Assignment'} GPIO ${p} &rarr; [${list.join(', ')}]`);
    }
  }

  // Fetch current live settings to compare
  let cur = settingsData;
  try {
    cur = await api('/api/settings');
  } catch (e) { }

  const diffItems = [];
  const addDiff = (sec, param, oldV, newV) => {
    if (String(oldV) !== String(newV)) {
      diffItems.push({ sec, param, oldV, newV });
    }
  };

  // Compare Network
  if (newCfg.network && cur.network) {
    addDiff('Network', 'Hostname', cur.network.hostname, newCfg.network.hostname);
    addDiff('Network', 'AP Name', cur.network.apName, newCfg.network.apName);
  }
  // Compare Channels
  const curChCount = cur.channelCount || (cur.channels ? cur.channels.length : 0);
  const newChCount = newCfg.channelCount || (newCfg.channels ? newCfg.channels.length : 0);
  addDiff('Channels', 'Channel Count', curChCount, newChCount);
  if (newCfg.automation && cur.automation) {
    addDiff('Automation', 'Synchronous Watering', cur.automation.synchronousWatering ? 'true' : 'false', newCfg.automation.synchronousWatering ? 'true' : 'false');
    addDiff('Automation', 'Water Restriction Warn Manual', cur.automation.waterRestrictionWarnManual ? 'true' : 'false', newCfg.automation.waterRestrictionWarnManual ? 'true' : 'false');
  }
  if (Array.isArray(newCfg.channels) && Array.isArray(cur.channels)) {
    const maxCh = Math.max(cur.channels.length, newCfg.channels.length);
    for (let i = 0; i < maxCh; i++) {
      const cOld = cur.channels[i] || {};
      const cNew = newCfg.channels[i] || {};
      if (cOld.name !== cNew.name) addDiff(`Channel ${i + 1}`, 'Name', cOld.name || '—', cNew.name || '—');
      if (cOld.relayPin !== cNew.relayPin) addDiff(`Channel ${i + 1}`, 'Relay GPIO', cOld.relayPin ?? '—', cNew.relayPin ?? '—');
      if (cOld.buttonPin !== cNew.buttonPin) addDiff(`Channel ${i + 1}`, 'Button GPIO', cOld.buttonPin ?? '—', cNew.buttonPin ?? '—');
      if (cOld.ledPin !== cNew.ledPin) addDiff(`Channel ${i + 1}`, 'LED GPIO', cOld.ledPin ?? '—', cNew.ledPin ?? '—');
    }
  }
  // Compare Flow
  if (newCfg.flow) {
    const fCur = cur.flow || {};
    addDiff('Flow', 'Enabled', fCur.enabled ? 'true' : 'false', newCfg.flow.enabled ? 'true' : 'false');
    addDiff('Flow', 'GPIO Pin', fCur.pin ?? -1, newCfg.flow.pin ?? -1);
    addDiff('Flow', 'Pulses/L', fCur.pulsesPerLiter || 450, newCfg.flow.pulsesPerLiter || 450);
    addDiff('Flow', 'Leak Protection', fCur.leakDetection ? 'true' : 'false', newCfg.flow.leakDetection ? 'true' : 'false');
    addDiff('Flow', 'Dry-Run Protection', fCur.dryRunProtection ? 'true' : 'false', newCfg.flow.dryRunProtection ? 'true' : 'false');
  }
  // Compare System
  if (newCfg.sys && cur.sys) {
    if (newCfg.sys.appName !== cur.sys.appName) addDiff('System', 'App Name', cur.sys.appName || '—', newCfg.sys.appName || '—');
    if (newCfg.sys.ntpServer !== cur.sys.ntpServer) addDiff('System', 'NTP Server', cur.sys.ntpServer, newCfg.sys.ntpServer);
    if (newCfg.sys.timezone !== cur.sys.timezone) addDiff('System', 'Timezone', cur.sys.timezone, newCfg.sys.timezone);
    if (newCfg.sys.statusLedPin !== cur.sys.statusLedPin) addDiff('System', 'Status LED GPIO', cur.sys.statusLedPin, newCfg.sys.statusLedPin);
  }
  if (newCfg.language && cur.language && newCfg.language !== cur.language) {
    addDiff('System', 'Language', cur.language, newCfg.language);
  }

  // Render modal content
  let bodyHtml = '';
  if (warnings.length > 0) {
    bodyHtml += `
      <div style="background: rgba(239, 68, 68, 0.12); border: 1px solid var(--danger); border-radius: 8px; padding: 12px; margin-bottom: 14px;">
        <div style="color: var(--danger); font-weight: 700; font-size: 0.9rem; display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
          ${ICONS.status_warning} <span>${t('pinConflictDetected') || 'PIN CONFLICT DETECTED!'}</span>
        </div>
        <ul style="margin: 0; padding-left: 20px; font-size: 0.8rem; color: var(--danger);">
          ${warnings.map(w => `<li style="margin-bottom: 4px;">${w}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  if (diffItems.length === 0) {
    bodyHtml += `
      <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 0.95rem;">
        <span style="font-size: 2rem; display: block; margin-bottom: 8px;">✓</span>
        ${t('configDiffNoChanges') || 'No differences found compared to current configuration.'}
      </div>
    `;
  } else {
    bodyHtml += `
      <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">
        ${t('sectionChanged') || 'Changed Parameters'} (${diffItems.length}):
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem;">
        <thead>
          <tr style="border-bottom: 1px solid var(--border-subtle); color: var(--text-muted); text-align: left;">
            <th style="padding: 6px 8px;">${t('diffSection') || 'Section'}</th>
            <th style="padding: 6px 8px;">${t('diffParam') || 'Parameter'}</th>
            <th style="padding: 6px 8px;">${t('oldVal') || 'Current'}</th>
            <th style="padding: 6px 8px;">${t('newVal') || 'New'}</th>
          </tr>
        </thead>
        <tbody>
          ${diffItems.map(d => `
            <tr style="border-bottom: 1px solid var(--border-subtle);">
              <td style="padding: 6px 8px;"><span style="padding: 2px 6px; border-radius: 4px; background: var(--card-bg); font-weight: 600;">${d.sec}</span></td>
              <td style="padding: 6px 8px; color: var(--text-primary); font-weight: 500;">${d.param}</td>
              <td style="padding: 6px 8px; color: var(--text-muted); text-decoration: line-through;">${d.oldV}</td>
              <td style="padding: 6px 8px; color: var(--accent); font-weight: 600;">${d.newV}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  document.getElementById('config-diff-body').innerHTML = bodyHtml;
  modal.style.display = 'flex';
  modal.classList.add('show');
}

function closeConfigDiffModal() {
  const modal = document.getElementById('config-diff-modal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('show');
  }
  window._pendingConfigFile = null;
  window._pendingConfigJson = null;
}

async function applyUploadedConfig() {
  if (!window._pendingConfigFile) return;
  const fd = new FormData();
  fd.append('config', window._pendingConfigFile);
  closeConfigDiffModal();
  toast('Uploading & applying configuration...', 'info', 3000);
  try {
    const r = await fetch('/upload', { method: 'POST', body: fd });
    const d = await r.json();
    if (d.status) {
      toast(t('saved'), 'success');
      if (await customConfirm(t('restart'), t('restartConfirm'))) {
        api('/restart');
        toast(ICONS.act_restart + ' ' + t('restart'), 'info');
      }
    } else {
      toast((t('error') || 'Error') + ': ' + (d.error || 'Failed to apply configuration'), 'error');
    }
  } catch (e) {
    toast((t('error') || 'Error') + ': ' + e.message, 'error');
  }
}
async function confirmRestart() { if (await customConfirm(t('restart'), t('restartConfirm'))) { api('/restart'); toast(ICONS.act_restart + ' ' + t('restart'), 'info'); } }
function confirmReset() {
  const overlay = document.getElementById('custom-modal-overlay');
  if (!overlay) return;

  const actionsDiv = overlay.querySelector('.modal-actions');
  const originalActionsHtml = actionsDiv.innerHTML;

  document.getElementById('custom-modal-title').innerText = t('backupWarningTitle') || 'Factory Reset';
  document.getElementById('custom-modal-message').innerHTML = t('backupWarningText') || 'Warning: This will delete all settings permanently. Do you want to download a backup of your configuration before continuing?';

  actionsDiv.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:8px; width:100%;">
      <a href="/download" class="btn btn-secondary" id="reset-backup" style="display:inline-flex; align-items:center; gap:6px; justify-content:center; width:100%; box-sizing:border-box;">${ICONS.act_download} ${t('downloadBackup')}</a>
      <div style="display:flex; gap:8px; width:100%;">
        <button class="btn btn-secondary" id="reset-cancel" style="flex:1; justify-content:center; box-sizing:border-box;">${t('cancel')}</button>
        <button class="btn btn-danger" id="reset-confirm" style="flex:1; justify-content:center; box-sizing:border-box;">${t('proceedReset')}</button>
      </div>
    </div>
  `;

  const cleanup = () => {
    overlay.style.display = 'none';
    overlay.classList.remove('show');
    actionsDiv.innerHTML = originalActionsHtml;
  };

  document.getElementById('reset-cancel').onclick = () => {
    cleanup();
  };

  document.getElementById('reset-backup').onclick = () => {
    // Keep modal open, let download trigger
  };

  document.getElementById('reset-confirm').onclick = () => {
    cleanup();
    api('/reset');
    toast(ICONS.act_reset + ' ' + t('reset'), 'warning');
  };

  overlay.style.display = 'flex';
  overlay.classList.add('show');
}


// MARK: Actions
async function toggleChannel(id) {
  if (statusData && statusData.emergency) {
    toast(t('emergencyActive') + "! " + t('cancel'), "error");
    return;
  }

  const card = document.getElementById(`ch-card-${id}`);
  const isCurrentlyActive = card ? card.classList.contains('active') : (statusData && statusData.channels && statusData.channels[id] && statusData.channels[id].active);
  const ch = (settingsData && settingsData.channels) ? settingsData.channels[id] : null;
  const isWateringChannel = !ch || ch.type !== 2; // Type 2 is Action (Lighting/relay without watering logic)
  const wrWarnManual = (settingsData && settingsData.automation && settingsData.automation.waterRestrictionWarnManual) ||
    (statusData && statusData.waterRestrictionWarnManual);
  const wrActive = statusData && statusData.waterRestrictionActive;

  if (!isCurrentlyActive && isWateringChannel && wrActive && wrWarnManual) {
    const confirmed = await customConfirm(
      `${ICONS.status_warning} <span>${t('waterRestrictionWarnTitle') || 'Water restriction active!'}</span>`,
      t('waterRestrictionWarnManualMsg') || 'A water restriction is currently active (temperature or time limits exceeded). Do you want to start watering manually anyway?',
      t('startAnyway') || 'Start anyway',
      t('cancel') || 'Cancel'
    );
    if (!confirmed) return;
  }

  try {
    const d = await api(`/api/channeltoggle?id=${id}`);
    const card = document.getElementById(`ch-card-${id}`);
    if (card) {
      card.classList.toggle('active', d.active);
      const sp = card.querySelector('span[style]');
      if (sp) { sp.textContent = d.active ? t('on') : t('off'); sp.style.color = d.active ? 'var(--accent)' : 'var(--text-muted)'; }
    }
    setTimeout(loadDashboard, 500);
  } catch (e) { }
}

async function emergencyStop() {
  try { await api('/api/emergencystop'); updateEmergencyBanner(true); loadDashboard(); } catch (e) { }
}
async function releaseEmergency() {
  try { await api('/api/emergencyrelease'); updateEmergencyBanner(false); loadDashboard(); } catch (e) { }
}

// Init
document.addEventListener('DOMContentLoaded', async () => {
  setTheme(getTheme());
  updateSidebarControls();

  try {
    const initStatus = await api('/api/status');
    if (initStatus && initStatus.epoch) {
      espTimeOffset = initStatus.epoch * 1000 - Date.now();
    }
  } catch (e) { }

  updateClock();
  setInterval(updateClock, 1000);
  statusInterval = setInterval(() => { if (currentSection === 'dashboard') loadDashboard(); }, 5000);
  showSection('dashboard');

  // Dynamic adjustment for tooltips to prevent viewport overflow
  const adjustTooltip = (e) => {
    const tip = e.target.closest('.info-tip');
    if (!tip) return;
    const vw = window.innerWidth;
    const rect = tip.getBoundingClientRect();
    const isMobile = vw <= 768;
    const tooltipWidth = isMobile ? Math.min(200, vw * 0.8) : 260;
    let offset = isMobile ? -30 : -10;
    const absoluteLeft = rect.left + offset;
    const absoluteRight = absoluteLeft + tooltipWidth;
    const margin = 12;
    if (absoluteRight > vw - margin) {
      offset = vw - margin - rect.left - tooltipWidth;
    }
    if (rect.left + offset < margin) {
      offset = margin - rect.left;
    }
    tip.style.setProperty('--tooltip-left', `${offset}px`);
  };
  document.addEventListener('mouseover', adjustTooltip, { passive: true });
  document.addEventListener('touchstart', adjustTooltip, { passive: true });
  document.addEventListener('focusin', adjustTooltip, { passive: true });
});

function togglePW(id, el) {
  const i = document.getElementById(id);
  if (i.type === 'password') {
    i.type = 'text';
    el.innerHTML = ICONS.act_hide_pw;
  } else {
    i.type = 'password';
    el.innerHTML = ICONS.act_show_pw;
  }
}

function formatHHMM(val) {
  if (val === undefined || val === null || val < 0) return "00:00";
  const h = Math.floor(val / 100).toString().padStart(2, '0');
  const m = (val % 100).toString().padStart(2, '0');
  return `${h}:${m}`;
}

function parseHHMM(timeStr) {
  if (!timeStr) return 0;
  const parts = timeStr.split(':');
  if (parts.length === 2) {
    return parseInt(parts[0], 10) * 100 + parseInt(parts[1], 10);
  }
  return 0;
}

// MARK: Custom Modal
function customAlert(title, message) {
  return new Promise(resolve => {
    const overlay = document.getElementById('custom-modal-overlay');
    document.getElementById('custom-modal-title').innerText = title;
    document.getElementById('custom-modal-message').innerHTML = message;

    const btnCancel = document.getElementById('custom-modal-btn-cancel');
    const btnOk = document.getElementById('custom-modal-btn-ok');

    btnCancel.style.display = 'none';
    btnOk.innerText = 'OK';
    btnOk.style.display = 'inline-flex';
    btnOk.style.flex = '1';
    btnOk.style.justifyContent = 'center';

    btnOk.onclick = () => {
      overlay.style.display = 'none';
      overlay.classList.remove('show');
      resolve(true);
    };

    overlay.style.display = 'flex';
    overlay.classList.add('show');
  });
}

function customConfirm(title, message, okText, cancelText) {
  return new Promise(resolve => {
    const overlay = document.getElementById('custom-modal-overlay');
    const titleEl = document.getElementById('custom-modal-title');
    titleEl.innerHTML = title;
    titleEl.style.display = 'flex';
    titleEl.style.alignItems = 'center';
    titleEl.style.gap = '8px';
    document.getElementById('custom-modal-message').innerHTML = message;

    const btnCancel = document.getElementById('custom-modal-btn-cancel');
    const btnOk = document.getElementById('custom-modal-btn-ok');

    const finalOk = okText || t('confirm') || 'OK';
    const finalCancel = cancelText || t('cancel') || 'Cancel';

    btnCancel.style.display = 'inline-flex';
    btnCancel.style.flex = '1';
    btnCancel.style.justifyContent = 'center';
    btnCancel.innerText = finalCancel;

    btnOk.style.display = 'inline-flex';
    btnOk.style.flex = '1';
    btnOk.style.justifyContent = 'center';
    btnOk.innerText = finalOk;

    btnOk.onclick = () => {
      overlay.style.display = 'none';
      overlay.classList.remove('show');
      resolve(true);
    };
    btnCancel.onclick = () => {
      overlay.style.display = 'none';
      overlay.classList.remove('show');
      resolve(false);
    };

    overlay.style.display = 'flex';
    overlay.classList.add('show');
  });
}

// MARK: Embedded Serial Console
function renderSerial() {
  const el = document.getElementById('section-serial'); if (!el) return;
  el.innerHTML = `
    <div class="page-header" style="flex-shrink:0;">
      <h2>${ICONS.act_webserial} <span>${t('webserial') || 'Serial Console'}</span></h2>
    </div>
    <div class="card" style="padding:0; flex:1; min-height:0; margin-bottom:0; overflow:hidden; display:flex; flex-direction:column;">
      <iframe src="/serial?embed=true" style="width:100%; flex:1; border:none; background:transparent; display:block;"></iframe>
    </div>
  `;
}

async function showPinmapModal() {
  let overlay = document.getElementById('pinmap-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'pinmap-modal-overlay';
    overlay.className = 'modal-overlay';
    overlay.style.display = 'none';
    document.body.appendChild(overlay);
  }

  overlay.innerHTML = `
    <div class="modal" style="max-width: 600px; width: 90%; display: flex; flex-direction: column; max-height: 85vh; padding: 24px;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-subtle); padding-bottom:12px; margin-bottom:16px;">
        <h3 style="margin:0; font-size:1.15rem; display:inline-flex; align-items:center; gap:8px;">
          ${ICONS.act_pinmap} <span>${t('pinMapTitle')}</span>
        </h3>
        <button onclick="closePinmapModal()" style="border:none; background:none; font-size:1.3rem; cursor:pointer; color:var(--text-muted); display:inline-flex; align-items:center; justify-content:center; padding:4px;">✕</button>
      </div>
      <div id="pinmap-modal-body" style="overflow-y:auto; flex:1; min-height:120px;">
        <div style="text-align:center;padding:24px 0;color:var(--text-muted);"><span style="display:inline-block;animation:spin 1s linear infinite;">↻</span> Loading...</div>
      </div>
      <div class="modal-actions" style="margin-top:16px; border-top: 1px solid var(--border-subtle); padding-top:12px; text-align:right;">
        <button class="btn btn-secondary" onclick="closePinmapModal()">${t('close')}</button>
      </div>
    </div>
  `;

  overlay.style.display = 'flex';
  overlay.classList.add('show');

  try {
    const res = await fetch('/api/pins');
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    const pinList = (data.pins || []).filter(p => p.inUse || (p.warning && p.warning.length > 0));

    let html = `
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.875rem; text-align:left;">
          <thead>
            <tr style="border-bottom:1px solid var(--border-subtle); color:var(--text-muted); font-weight:600; height:32px;">
              <th style="padding:6px 4px; width:80px;">GPIO</th>
              <th style="padding:6px 4px; width:80px;">${t('pinMapType')}</th>
              <th style="padding:6px 4px;">${t('pinMapStatus')}</th>
            </tr>
          </thead>
          <tbody>
    `;

    if (pinList.length === 0) {
      html += `<tr><td colspan="3" style="padding:24px 4px; text-align:center; color:var(--text-muted);">${t('pinMapUnused')}</td></tr>`;
    } else {
      pinList.forEach(p => {
        let typeText = [];
        if (p.validOutput) typeText.push('OUT');
        if (p.validInput) typeText.push('IN');

        let statusStyle = (p.warning && p.warning.startsWith('CONFLICT')) ? 'color:var(--danger);font-weight:bold;' : 'color:var(--text-muted);';
        let statusText = p.warning || 'In Use';

        html += `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.04); height:36px;">
            <td style="padding:6px 4px; font-weight:bold; color:var(--accent);">GPIO ${p.gpio}</td>
            <td style="padding:6px 4px; font-size:0.75rem; color:var(--text-muted);">${typeText.join('/')}</td>
            <td style="padding:6px 4px; ${statusStyle}">${statusText}</td>
          </tr>
        `;
      });
    }

    html += `
          </tbody>
        </table>
      </div>
    `;
    document.getElementById('pinmap-modal-body').innerHTML = html;
  } catch (e) {
    document.getElementById('pinmap-modal-body').innerHTML = `<div style="color:var(--danger);text-align:center;padding:24px 0;">${t('pinmapLoadError')}</div>`;
  }
}

function closePinmapModal() {
  const overlay = document.getElementById('pinmap-modal-overlay');
  if (overlay) {
    overlay.style.display = 'none';
    overlay.classList.remove('show');
  }
}

window.showPinmapModal = showPinmapModal;
window.closePinmapModal = closePinmapModal;

