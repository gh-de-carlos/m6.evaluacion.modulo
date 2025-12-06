# Evaluación de portafolio

## Contexto del Proyecto

Imagina que eres parte de un equipo de desarrollo que trabaja en la creación de una aplicación web simple para gestionar información de productos de una tienda en línea. Esta aplicación debe permitir a los usuarios ver productos y agregar algunos datos relacionados, como el nombre, la descripción y el precio. Además, debes asegurarte de que los datos de los productos sean almacenados de manera persistente y puedan ser recuperados incluso después de reiniciar el servidor.

Tu tarea será construir el backend de esta aplicación utilizando Node.js y Express. A través de este proyecto, aprenderás a trabajar con servidores web, a manejar archivos de datos persistentes y a gestionar dependencias con npm. Además, aplicarás prácticas de manejo de errores y configurarás un servidor que sirva tanto contenido estático (como imágenes y archivos CSS) como dinámico (como listas de productos).

Este proyecto será el fundamento para una futura aplicación más compleja, y servirá como una excelente oportunidad para mejorar tus habilidades en el desarrollo web backend utilizando tecnologías modernas.

## Instrucciones

Utilizando los conceptos aprendidos en el curso, deberás realizar las siguientes tareas en tu proyecto. Al finalizar, tu proyecto será un ejemplo completo de una aplicación web básica que utiliza Node.js y Express para servir contenidos estáticos y dinámicos, administrar dependencias y manejar errores de manera adecuada.

Recuerda que este proyecto será parte de tu portafolio personal y debe reflejar tus habilidades en el desarrollo con Node.js y Express.

### Instalación y configuración del entorno Node.js y Express:

- Comienza con la instalación de Node.js y npm en tu máquina local.
- Inicializa un nuevo proyecto de Node.js con el comando npm init y configura Express para iniciar un servidor web básico que pueda escuchar en el puerto 3000.
- Documenta los pasos que seguiste para instalar y configurar tu entorno de desarrollo. Explica qué es npm, cómo funciona, y cómo Express facilita la creación de servidores en Node.js.

### Configuración del servidor Express y gestión de rutas:

- Crea una ruta básica (/) que responda con un mensaje simple como "¡Bienvenido a la tienda en línea!".
- Crea una segunda ruta (/productos) que renderice una lista estática de productos utilizando EJS o cualquier motor de plantillas.
- El objetivo aquí es entender cómo manejar rutas y respuestas dinámicas en una aplicación web.

### Persistencia de datos en archivo de texto plano:

- Utilizando el módulo fs (sistema de archivos de Node.js), crea un archivo .json o .txt donde puedas almacenar la información de los productos que se ingresen a través de un formulario.
- Implementa una ruta que permita al usuario agregar productos al archivo de texto y otra para leer los productos almacenados y mostrarlos en la página web.
- Asegúrate de manejar la lectura y escritura de archivos de manera asíncrona para no bloquear el hilo de ejecución.

### Uso de npm para la gestión de dependencias:

- A medida que avanzas, utilizarás varias dependencias adicionales en tu proyecto. Asegúrate de gestionar estas dependencias utilizando npm.
- Algunas dependencias comunes que puedes utilizar incluyen body-parser para manejar formularios de usuarios y nodemon para facilitar el reinicio automático del servidor durante el desarrollo.
- Explica cómo utilizaste estas dependencias y cómo npm facilita la instalación y gestión de las mismas.

### Manejo de errores en el servidor:

- Implementa un manejo básico de errores en tu servidor Express. Por ejemplo, si el usuario accede a una ruta inexistente, el servidor debe devolver un mensaje adecuado de error (404).
- Además, configura un middleware para capturar errores generales del servidor y enviar un mensaje de error más detallado al cliente.

### Pruebas y puesta en ejecución de la aplicación:

- Una vez que hayas implementado todas las funcionalidades anteriores, prueba tu aplicación para asegurarte de que los datos se almacenan correctamente y que las rutas funcionan como se espera.
- Asegúrate de que el servidor funcione sin errores y documenta cómo ejecutar y mantener el servidor en producción (en un entorno local primero).
- Añade cualquier detalle relacionado con la puesta en ejecución de tu servidor en tu documentación.

## Producto Esperado

Tu proyecto debe contener los siguientes elementos:

- Servidor Express básico que sirva contenido estático y dinámico.
- Persistencia de productos en un archivo de texto plano utilizando fs.
- Rutas básicas para mostrar y agregar productos a través de formularios.
- Manejo de errores básico en el servidor.
- Documentación clara sobre la instalación del entorno, las dependencias utilizadas y cómo ejecutar la aplicación.
- Pruebas que demuestren que la aplicación funciona correctamente y que los productos se guardan y se leen desde el archivo correctamente.

## Endpoints disponibles

| Método | Ruta                  | Descripción                                   |
|--------|-----------------------|-----------------------------------------------|
| GET    | /                     | Muestra un mensaje de bienvenida.             |
| GET    | /productos            | Muestra la lista de productos.                |
| GET    | /productos/agregar    | Muestra el formulario para agregar un producto. |
| POST   | /productos            | Agrega un nuevo producto a la lista.          |
