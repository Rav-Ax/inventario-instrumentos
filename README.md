README...
-----------------------------------------------------------------------------------------------------------------------------------------
Inventario-ZymphShop

de primeras querpia intentar crear una app web con la vista del cliente de la tienda para poder comprar instrumentos, pero consideré que podría aplicar de mejor manera el "CRUD" en una App que ayude al propietario a la organización del stock de su tienda, creando instrumentos disponibles, editando información, eliminando instrumentos del inventario y buscando también dentro de los elementos agregados.

Cómo hacerlo funcionar:

Escribir npm install en la terminal para instalar todo.

Escribir npm run dev para levantar la página.

Abrir el link que sale ahí (el de localhost).

useLocalStorage.js: Guarda los datos en el navegador. Así, si se reinicia la página, los instrumentos que se creaaron no se borran.

InstrumentoForm.jsx: Es el formulario para escribir los datos este también revisa que no quede ningún campo vacío antes de guardar.

App.jsx (guardar/editar): Aquí está la lógica de los botones para agregar un instrumento nuevo o editar uno que ya existe.

ConfirmModal.jsx: Ventana de confirmación para que no borrar items por error.

api.js + TipoCambio.jsx: Se conecta a internet para buscar el precio actual del dólar o euro. Si no hay internet, muestra un mensaje de error sin que se caiga la página.

Dejé una seed (semilla) principal, conel dato entregado y otros más de prueba, si agrega más items, los puede borrar por consola del navegador.

Me agradó la idea de agregar hooks personalizados y no usar uuid sino el date.now para agregarle una id rápida que consta en el milisegundo que se crea el item. Ya que el funcionamiento del buscador se basa en texto, no consideré necesario agregarlo directamente al proyecto.

preferí también usra el NaN para facilitar el manejo de los números y tener controlada la sintaxis o los datos ingresados.

Muchas gracias si leyó esto. Que tenga buen día.