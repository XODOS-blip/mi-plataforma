TARGET := xodos-store
BUILD := build
SOURCES := source

include $(DEVKITARM)/3ds_rules

CFLAGS := -march=armv6k -mtune=mpcore -mfloat-abi=hard -mfpu=vfp -B$(DEVKITARM)/arm-none-eabi/lib/armv6k/fpu/ -g -Wall -O2 -mword-relocations -ffunction-sections -fdata-sections -I$(DEVKITPRO)/libctru/include
LDFLAGS := -specs=3dsx.specs -g -Wl,-Map,$(BUILD)/$(TARGET).map -Wl,--gc-sections
LIBS := -L$(DEVKITPRO)/libctru/lib -lctru
CC := $(DEVKITARM)/bin/arm-none-eabi-gcc

.PHONY: all clean
all: $(BUILD)/$(TARGET).3dsx

$(BUILD):
	mkdir -p $(BUILD)

$(BUILD)/$(TARGET).elf: $(SOURCES)/main.c | $(BUILD)
	$(CC) $(CFLAGS) $< $(LDFLAGS) $(LIBS) -o $@

$(BUILD)/$(TARGET).3dsx: $(BUILD)/$(TARGET).elf
	3dsxtool $< $@

clean:
	rm -rf $(BUILD)
