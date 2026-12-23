TARGET := xodos-store
BUILD := build
SOURCES := source

include $(DEVKITPRO)/libctru/base_rules

CFLAGS := -g -Wall -O2 -mword-relocations -ffunction-sections -fdata-sections
LDFLAGS := -specs=3dsx.specs -g -Wl,-Map,$(BUILD)/$(TARGET).map -Wl,--gc-sections
LIBS := -lctru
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
