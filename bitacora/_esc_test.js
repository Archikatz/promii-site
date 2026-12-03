const esc = s => String(s ?? '').replace(/&/g, '\x26amp;').replace(/</g, '\x26lt;').replace(/"/g, '\x26quot;');
