"""Configure Claude Code on macOS, Linux and WSL using the Python standard library."""

import getpass
import json
import os
from pathlib import Path
import sys
import tempfile

directory = Path(os.environ.get("CLAUDE_CONFIG_DIR") or Path.home() / ".claude")
path = directory / "settings.json"
if path.is_symlink():
    sys.exit("配置文件是符号链接，未修改。")
old = path.read_bytes() if path.exists() else b""
try:
    settings = json.loads(old) if old.strip() else {}
except (ValueError, UnicodeError):
    sys.exit("无法读取 settings.json，请先检查 JSON 格式。")
if not isinstance(settings, dict) or not isinstance(settings.setdefault("env", {}), dict):
    sys.exit("settings.json 中的配置和 env 必须是 JSON 对象，未修改。")

if not sys.stdin.isatty():
    sys.exit("请在交互终端中运行。")
key = getpass.getpass("ALZ API Key (hidden): ").strip()
if not key or any(c.isspace() for c in key):
    sys.exit("令牌为空或包含空白字符，未修改。")
settings["env"].update(
    ANTHROPIC_BASE_URL="https://api.alz-ai.cn",
    ANTHROPIC_MODEL=sys.argv[1],
    ANTHROPIC_AUTH_TOKEN=key,
)


def save(target, content):
    tmp = tempfile.NamedTemporaryFile(dir=directory, delete=False)
    try:
        with tmp:
            tmp.write(content)
        os.replace(tmp.name, target)
    finally:
        if os.path.exists(tmp.name):
            os.unlink(tmp.name)


directory.mkdir(mode=0o700, parents=True, exist_ok=True)
if path.exists():
    save(directory / "settings.json.bak", old)
save(path, (json.dumps(settings, ensure_ascii=False, indent=2) + "\n").encode())
print(f"Claude Code ready: {sys.argv[1]} ({path})")
