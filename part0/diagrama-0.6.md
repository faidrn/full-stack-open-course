sequenceDiagram
    participant browser
    participant server

    Note right of browser: El usuario escribe una nota y hace clic en el botón Save en /spa
    Note right of browser: El manejador de eventos en spa.js previene el envío tradicional del formulario
    Note right of browser: spa.js crea la nueva nota, la añade a la lista local y vuelve a renderizar las notas en el DOM sin recargar

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa (Content-Type: application/json)
    activate server
    Note left of server: El servidor guarda la nueva nota en la lista/base de datos
    server-->>browser: 201 Created {"message":"note created"}
    deactivate server