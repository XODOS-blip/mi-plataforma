#include <3ds.h>
#include <stdio.h>
#include <string.h>

static int selected = 0;
static const char *items[] = {
    "Abrir tienda web XODOS (QR/manual)",
    "Como instalar con FBI",
    "Acerca de XODOS Store",
    "Salir"
};
static const int item_count = 4;

static void draw(void) {
    consoleClear();
    printf("\x1b[1;1H\x1b[36mXODOS STORE\x1b[0m  |  Nintendo 3DS\n");
    printf("\x1b[2;1HCreado por XODOS\n");
    printf("\x1b[4;1HUsa ARRIBA/ABAJO y A para seleccionar.\n\n");
    for (int i = 0; i < item_count; i++) {
        printf("%s %s\n", i == selected ? ">" : " ", items[i]);
    }
    printf("\n\x1b[13;1HEstado de red: %s\n", aptIsNetConnected() ? "conectada" : "sin conexion");
    printf("\x1b[15;1HLa tienda web administra el catalogo y los enlaces.\n");
    printf("\x1b[16;1Hhttps://xodos-blip.github.io/mi-plataforma/\n");
    printf("\x1b[19;1HNota: esta version es un cliente inicial; no instala\nCIA automaticamente ni descarga juegos en segundo plano.\n");
    printf("\x1b[23;1HSTART: salir  |  HOME: menu del sistema\n");
}

int main(int argc, char **argv) {
    gfxInitDefault();
    consoleInit(GFX_TOP, NULL);
    aptInit();
    draw();
    while (aptMainLoop()) {
        hidScanInput();
        u32 down = hidKeysDown();
        if (down & KEY_UP) { selected = (selected + item_count - 1) % item_count; draw(); }
        if (down & KEY_DOWN) { selected = (selected + 1) % item_count; draw(); }
        if (down & KEY_A) {
            consoleClear();
            if (selected == 0) {
                printf("XODOS STORE\n\nAbre el navegador de tu 3DS y visita:\n\nhttps://xodos-blip.github.io/mi-plataforma/\n\nEntra en tu cuenta y abre la tienda.\n\nPulsa B para volver.");
            } else if (selected == 1) {
                printf("INSTALACION CON FBI\n\n1. Descarga solo CIA de homebrew o software autorizado.\n2. Abre FBI en tu consola.\n3. Usa Remote Install / QR si el publicador lo ofrece,\n   o instala desde la tarjeta SD.\n4. Confirma la instalacion en FBI.\n\nPulsa B para volver.");
            } else if (selected == 2) {
                printf("XODOS STORE - CLIENTE INICIAL\n\nAutor: XODOS\nPlataforma: Nintendo 3DS\nSitio: xodos-blip.github.io/mi-plataforma\n\nEsta compilacion es una interfaz companion. La conexion\nsegura con el catalogo y descargas se añadira en una\niteracion posterior.\n\nPulsa B para volver.");
            } else break;
            while (aptMainLoop()) { hidScanInput(); if (hidKeysDown() & KEY_B) break; gspWaitForVBlank(); }
            draw();
        }
        if (down & KEY_START) break;
        gspWaitForVBlank();
    }
    aptExit();
    gfxExit();
    return 0;
}
