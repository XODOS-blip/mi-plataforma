# XODOS Store para Nintendo 3DS

Cliente homebrew inicial con interfaz nativa, menú y guía de acceso a la tienda web. Autor visible: XODOS.

## Compilación

Requiere devkitPro/devkitARM y `3ds-dev`:

```sh
cd clients/3ds
make
```

Produce `build/xodos-store.3dsx` para Homebrew Launcher.

## Estado real de esta versión

Esta primera entrega es un **cliente companion/prototipo funcional de interfaz**. Muestra el acceso a la tienda web y las instrucciones de FBI. Todavía no implementa inicio de sesión Supabase dentro de la consola, lectura dinámica del catálogo, descargas HTTP ni instalación automática. No afirmamos que esas funciones estén listas.

La web estática no puede instalar CIA por sí sola. FBI mantiene el control y la confirmación de la instalación. Distribuye únicamente homebrew, software propio o contenido autorizado.
