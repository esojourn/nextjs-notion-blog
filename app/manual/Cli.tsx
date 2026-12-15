import { api, models } from '@/data/manualContent'
import CodeBlock from './CodeBlock'

const scripts = 'https://blog.alz-ai.cn/static/scripts/manual'

function OneClickSetup({ claude = false }: { claude?: boolean }) {
  const win = `${scripts}/${claude ? 'claude.ps1' : 'codex.js'}`
  const unix = `${scripts}/${claude ? 'claude.py' : 'codex.js'}`
  const model = claude ? models.opus : models.gpt
  return (
    <>
      <h2>一键配置模型和密钥</h2>
      <p>
        <span className="win">在 PowerShell 运行下方命令。</span>
        <span className="unix">
          在终端运行下方命令，需要 curl 和 {claude ? 'Python 3' : 'Node.js'}。
        </span>
        默认使用 <code>{model}</code>，也可把命令末尾的模型 ID 换成{' '}
        <code>{claude ? models.sonnet : models.sol}</code>。
      </p>
      <div className="win">
        <CodeBlock>
          {claude
            ? `& ([scriptblock]::Create((Invoke-RestMethod '${win}'))) ${model}`
            : `node.exe -e (Invoke-RestMethod '${win}') ${model}`}
        </CodeBlock>
      </div>
      <div className="unix">
        <CodeBlock>{`${claude ? 'python3 -c' : 'node -e'} "$(curl -fsSL ${unix})" ${model}`}</CodeBlock>
      </div>
      <p>
        看到 <code>ALZ API Key (hidden)</code> 后，粘贴<a href={`${api}/console/token`}>本站令牌</a>
        并按回车。输入时会隐藏密钥。看到 <code>{claude ? 'Claude Code' : 'Codex'} ready</code>{' '}
        就配置好了。
        <strong>以后重开终端可直接启动。</strong>更换令牌时重新运行这条命令即可。
      </p>
      <p>
        密钥以明文保存在当前用户的{' '}
        <code>{claude ? '~/.claude/settings.json' : '~/.codex/.env'}</code>
        中。原配置会备份到同目录的 <code>.bak</code> 文件，请勿分享或提交这些文件。{' '}
        <a className="win" href={win}>
          查看配置脚本
        </a>
        <a className="unix" href={unix}>
          查看配置脚本
        </a>
      </p>
    </>
  )
}

function NpmInstall({ claude = false }: { claude?: boolean }) {
  const pkg = claude ? '@anthropic-ai/claude-code' : '@openai/codex'
  const command = claude ? 'claude' : 'codex'
  return (
    <>
      <p>
        先安装 <a href="https://nodejs.org/zh-cn/download">Node.js LTS</a>（可选 24.x，含
        npm），重开终端。
        <span className="win">
          在 PowerShell 运行以下命令，使用 <code>.cmd</code> 可避免执行策略拦截 npm 的脚本。
        </span>
        <span className="linux">在 WSL 里请使用 Linux 版 Node.js。</span>
      </p>
      <div className="win">
        <CodeBlock>{`node.exe --version
npm.cmd --version
npm.cmd install -g ${pkg}@latest
${command}.cmd --version`}</CodeBlock>
      </div>
      <div className="unix">
        <CodeBlock>{`node --version
npm --version
npm install -g ${pkg}@latest
${command} --version`}</CodeBlock>
      </div>
      <p>
        最后一行应显示 {claude ? 'Claude Code' : 'codex-cli'} 的版本号。
        <span className="win">
          若找不到命令，运行 <code>npm.cmd config get prefix</code>，确认输出的目录已加入用户
          Path，重开终端再试。
        </span>
      </p>
    </>
  )
}

export function ClaudeCode() {
  return (
    <>
      <section>
        <h2>安装 Claude Code</h2>
        <div className="win">
          <p>
            打开普通 PowerShell，运行官方原生安装命令。无需 Node.js。要用 Git Bash 工具，可先安装{' '}
            <a href="https://git-scm.com/downloads/win">Git for Windows</a>。
          </p>
          <CodeBlock>irm https://claude.ai/install.ps1 | iex</CodeBlock>
          <p>看到安装成功的提示后，重新打开 PowerShell，检查版本。</p>
          <CodeBlock>claude --version</CodeBlock>
          <details>
            <summary>已安装，但找不到 claude？</summary>
            <p>
              原生版默认装在用户目录的 <code>.local\bin</code>。先在当前窗口临时加入 Path 并验证。
            </p>
            <CodeBlock>{String.raw`$env:Path = "$env:USERPROFILE\.local\bin;$env:Path"
claude --version`}</CodeBlock>
            <p>
              若能显示版本号，在 Windows 的「编辑帐户的环境变量 → 用户变量 → Path」中新增{' '}
              <code>%USERPROFILE%\.local\bin</code>，再重开终端。
            </p>
          </details>
        </div>
        <div className="unix">
          <p>
            在终端运行官方原生安装命令。
            <span className="linux">使用 WSL 时，请打开 Linux 发行版的终端。</span>
          </p>
          <CodeBlock>curl -fsSL https://claude.ai/install.sh | bash</CodeBlock>
          <p>
            安装后重开终端，检查版本。若找不到命令，确认 <code>~/.local/bin</code> 已加入 PATH。
          </p>
          <CodeBlock>claude --version</CodeBlock>
        </div>
        <details>
          <summary>备选安装方式 · npm</summary>
          <p>
            原生版和 npm 版任选一种。当前使用 npm 12 时，请先查看
            <a href="https://code.claude.com/docs/en/troubleshoot-install#fix-an-npm-12-install">
              安装脚本说明
            </a>
            。
          </p>
          <NpmInstall claude />
        </details>
      </section>
      <section>
        <OneClickSetup claude />
        <details>
          <summary>脚本改了哪些设置？</summary>
          <p>
            脚本会更新用户级 <code>settings.json</code> 中的 <code>env</code>。模型和令牌分别写入{' '}
            <code>ANTHROPIC_MODEL</code> 和 <code>ANTHROPIC_AUTH_TOKEN</code>。
            <code>ANTHROPIC_BASE_URL</code> 设为 <code>{api}</code>，Claude Code 会自动追加{' '}
            <code>/v1/messages</code>。若设置了 <code>CLAUDE_CONFIG_DIR</code>，则使用该目录。
          </p>
        </details>
      </section>
      <section>
        <h2>启动并验证 Claude Code</h2>
        <p>
          在项目目录运行下方命令。
          <span className="win">
            若使用 npm 版，运行 <code>claude.cmd</code>。
          </span>
        </p>
        <CodeBlock>claude</CodeBlock>
        <p>
          首次运行按提示选择主题、阅读安全说明。确认项目目录可信后再授权。发送「只回复 OK」，用{' '}
          <code>/status</code> 检查当前配置，并在<a href={`${api}/console/log`}>使用日志</a>
          核对模型。
        </p>
        <details>
          <summary>仍然连到旧地址或提示登录？</summary>
          <p>
            先退出并重新启动 Claude Code。若仍有问题，检查脚本提示的配置路径，以及项目中的{' '}
            <code>.claude/settings.json</code>、终端里的旧 <code>ANTHROPIC_API_KEY</code>{' '}
            和启动参数是否有冲突。
          </p>
          <p>
            详见<a href="https://code.claude.com/docs/en/setup">安装文档</a>和
            <a href="https://code.claude.com/docs/en/env-vars">环境变量说明</a>。
          </p>
        </details>
      </section>
    </>
  )
}

export function Codex() {
  return (
    <>
      <section>
        <h2>安装 OpenAI Codex CLI</h2>
        <NpmInstall />
      </section>
      <section>
        <OneClickSetup />
        <details>
          <summary>核对 Responses 接口配置</summary>
          <p>
            脚本会调用 Codex 更新 <code>~/.codex/config.toml</code>，并把令牌保存到同目录的{' '}
            <code>.env</code>。若设置了 <code>CODEX_HOME</code>
            ，则使用该目录。以下是默认模型的配置示例，无需重复粘贴。
          </p>
          <CodeBlock>{`model = "${models.gpt}"
model_provider = "alz"

[model_providers.alz]
name = "ALZ"
base_url = "${api}/v1"
wire_api = "responses"
env_key = "ALZ_API_KEY"`}</CodeBlock>
          <p>
            Codex 会把请求发到 <code>/v1/responses</code>。<code>env_key</code>{' '}
            指定变量名，请勿在这里填写密钥。
          </p>
        </details>
      </section>
      <section>
        <h2>启动并验证 Codex</h2>
        <p>在项目目录下启动 Codex，只信任你了解的项目。</p>
        <div className="win">
          <CodeBlock>codex.cmd</CodeBlock>
          <p>
            首次运行若出现沙箱设置，请按提示选择。默认沙箱需要管理员授权，普通用户也可选非管理员沙箱。等初始化完成后再输入消息。详见
            <a href="https://developers.openai.com/codex/windows/">Windows 沙箱说明</a>。
          </p>
        </div>
        <div className="unix">
          <CodeBlock>codex</CodeBlock>
        </div>
        <p>
          发送「只回复 OK」。在 <code>/status</code> 查看当前模型，并在
          <a href={`${api}/console/log`}>使用日志</a>核对请求。
        </p>
        <details>
          <summary>找不到密钥、配置未生效或启动失败？</summary>
          <p>
            更新到最新版 Codex，确认 <code>.env</code> 与 <code>config.toml</code>{' '}
            在同一用户配置目录，并检查终端中是否已有同名的 <code>ALZ_API_KEY</code>{' '}
            覆盖了保存的令牌。详见
            <a href="https://developers.openai.com/codex/config-reference/">Codex 配置参考</a>。
          </p>
          <p className="win">
            若自定义目录太长，报错包含 <code>path must be shorter than SUN_LEN</code>，可运行{' '}
            <code>codex.cmd --no-daemon</code> 跳过后台服务。
          </p>
        </details>
      </section>
    </>
  )
}
