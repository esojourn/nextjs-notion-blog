import Image from '@/components/Image'
import { api, models } from '@/data/manualContent'
import CodeBlock from './CodeBlock'
import HermesMirror from './HermesMirror'
import hermesRelease from './hermesRelease.json'

const { assets, version, windowsBundle } = hermesRelease
const release = `https://github.com/NousResearch/hermes-agent/releases/tag/v${version}`
const installer = `${assets}/HermesBundled-${version}`
const scripts = `https://raw.githubusercontent.com/NousResearch/hermes-agent/v${version}/scripts`
const files = `${process.env.BASE_PATH || ''}/static/hermes/v${version}`

function Screenshot({
  src,
  alt,
  ...size
}: {
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <a
      className="block"
      href={`${process.env.BASE_PATH || ''}${src}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`在新标签页查看原图，${alt}`}
    >
      <Image src={src} alt={alt} {...size} className="cursor-zoom-in" unoptimized />
    </a>
  )
}

function Downloads() {
  return (
    <section>
      <h2>安装 Hermes Agent 官方桌面版</h2>
      <p>
        以下安装包来自 <a href={release}>Nous Research 官方 v{version} 发布页</a>
        ，已包含运行环境，无需另装命令行工具。
      </p>
      <div className="win">
        <p>需要 Windows 11 22H2（系统版本 22621）或更高版本。通用版会自动匹配 x64 或 ARM64。</p>
        <div className="manual-links">
          <a href={`${assets}/${windowsBundle}`}>官方下载 · 通用版</a>
          <HermesMirror />
        </div>
        <p>
          想减小下载体积，可在「设置 → 系统 → 系统信息」查看系统类型，单独下载{' '}
          <a href={`${installer}-win-x64.msixbundle`}>官方 x64 版</a> 或{' '}
          <a href={`${installer}-win-arm64.msixbundle`}>官方 ARM64 版</a>。
        </p>
        <p>
          双击下载的 <code>.msixbundle</code>{' '}
          文件，在「应用安装程序」中点「安装」。完成后，从开始菜单打开 Hermes Agent。
        </p>
        <details>
          <summary>校验 Windows 通用版安装包</summary>
          <p>在下载目录打开 PowerShell，运行下方命令。文件名中的数字是 Windows 包版本号。</p>
          <CodeBlock>{`(Get-FileHash .\\${windowsBundle} -Algorithm SHA256).Hash`}</CodeBlock>
          <p>
            将结果与<a href={`${files}/SHA256SUMS.txt`}>本站根据官方通用包计算的 SHA-256</a>{' '}
            比对。单独下载的 x64 和 ARM64 包不适用。
            <a href={`${files}/LICENSE.txt`}>查看官方许可声明</a>
          </p>
        </details>
      </div>
      <div className="mac">
        <p>
          桌面安装包需要 Apple 芯片（M 系列）和 macOS 13
          或更高版本。可在苹果菜单的「关于本机」中查看芯片和系统版本。
        </p>
        <div className="manual-links">
          <a href={`${installer}-mac-arm64.dmg`}>官方下载 · Apple 芯片 (.dmg)</a>
        </div>
        <p>
          打开 DMG，将 Hermes Agent 拖入「应用程序」，再从「应用程序」启动。Intel Mac
          可使用下方的命令行版。
        </p>
      </div>
      <div className="linux">
        <p>
          有图形桌面的 Linux 可运行 AppImage。用 <code>uname -m</code> 查看架构，用{' '}
          <code>getconf GNU_LIBC_VERSION</code> 查看 glibc 版本。
        </p>
        <ul>
          <li>x86_64 选 x64，需要 glibc 2.35 或更高版本（如 Ubuntu 22.04、Debian 12）。</li>
          <li>aarch64 选 ARM64，需要 glibc 2.39 或更高版本（如 Ubuntu 24.04、Debian 13）。</li>
        </ul>
        <p>仅使用终端的 WSL 可按下方说明安装命令行版。</p>
        <div className="manual-links">
          <a href={`${installer}-linux-x86_64.AppImage`}>官方下载 · x64 (.AppImage)</a>
          <a href={`${installer}-linux-arm64.AppImage`}>官方下载 · ARM64 (.AppImage)</a>
        </div>
        <p>
          在文件属性中允许作为程序执行，再双击运行。首次启动时需解压内置运行环境，请等待欢迎页出现。
        </p>
      </div>
      <details>
        <summary>只安装官方命令行版</summary>
        <p>以下命令用于全新安装 v{version}，会联网下载源码和依赖。已有桌面版可跳过。</p>
        <div className="win">
          <CodeBlock>{`& ([scriptblock]::Create((Invoke-RestMethod '${scripts}/install.ps1'))) -Branch v${version}`}</CodeBlock>
        </div>
        <div className="unix">
          <CodeBlock>{`curl -fsSL ${scripts}/install.sh | bash -s -- --branch v${version}`}</CodeBlock>
        </div>
        <p>
          装好后重开终端，运行 <code>hermes model</code> 添加自定义端点。地址、接口模式和模型 ID
          见下文。更多选项见
          <a href="https://hermesagent.com/docs/getting-started/installation">官方安装文档</a>。
        </p>
      </details>
    </section>
  )
}

function Provider({ claude }: { claude: boolean }) {
  const name = claude ? 'ALZ Claude' : 'ALZ GPT'
  const mode = claude ? 'Anthropic Messages' : 'Chat Completions'
  const path = claude ? '/v1/messages' : '/v1/chat/completions'
  return (
    <div className="manual-provider">
      <h3>{claude ? 'Claude · Opus / Sonnet' : 'GPT'}</h3>
      <dl>
        <dt>名称</dt>
        <dd>{name}</dd>
        <dt>提供商 ID</dt>
        <dd>
          <code>{claude ? 'alz-claude' : 'alz-gpt'}</code>
        </dd>
        <dt>端点 URL</dt>
        <dd>
          <code>{api}/v1</code>
        </dd>
        <dt>API 模式</dt>
        <dd>
          <strong>{mode}</strong>
        </dd>
        <dt>默认模型</dt>
        <dd>
          <code>{claude ? models.opus : models.gpt}</code> 或{' '}
          <code>{claude ? models.sonnet : models.sol}</code>
        </dd>
        <dt>API 密钥</dt>
        <dd>在微信上收到的令牌</dd>
        <dt>请求路径</dt>
        <dd>
          <code>{path}</code>
        </dd>
      </dl>
    </div>
  )
}

export default function Hermes() {
  return (
    <>
      <Downloads />
      <section>
        <h2>找到自定义端点</h2>
        <p>
          以下截图来自官方 v{version} 的 Linux x64
          桌面版。红框标出点击位置，蓝框标出填写区域。有序号时按图中顺序操作，点击图片可放大查看。
        </p>
        <p>
          首次打开「设置
          Hermes」时，可直接点「跳过设置」。进入欢迎页后，点左下角「设置」，在「模型」下打开「提供商与密钥」。
        </p>
        <details>
          <summary>查看首次启动和设置入口</summary>
          <Screenshot
            src="/static/images/manual/hermes-gui-01.png"
            alt="设置 Hermes 窗口左下角的跳过设置按钮"
            width={1355}
            height={915}
          />
          <Screenshot
            src="/static/images/manual/hermes-gui-02.png"
            alt="先点左下角的设置，再点模型分组中的提供商与密钥"
            width={1355}
            height={915}
          />
        </details>
        <p>
          向下滚动，展开「高级」，找到「自定义端点」下的「添加端点」表单。已有端点时，点「新建端点」。
        </p>
        <details>
          <summary>查看「高级」里的自定义端点</summary>
          <Screenshot
            src="/static/images/manual/hermes-advanced.png"
            alt="展开高级后，自定义端点下方显示添加端点表单"
            width={1052}
            height={340}
          />
        </details>
      </section>
      <section>
        <h2>填写模型和 API 密钥</h2>
        <p>只用一类模型就填对应的一组。两类都用时，分别保存两个端点，提供商 ID 要不同。</p>
        <p className="manual-note">
          <strong>Claude 选 Anthropic Messages，GPT 选 Chat Completions。</strong>
          两组端点 URL 都填到 <code>/v1</code>。Hermes 会自动拼接请求路径。只改模型名不会切换 API
          模式，用错模式可能导致 Claude 提示缓存无法生效。
        </p>
        <div className="manual-providers">
          <Provider claude />
          <Provider claude={false} />
        </div>
        <details>
          <summary>查看 Claude 填写截图</summary>
          <Screenshot
            src="/static/images/manual/hermes-gui-03.png"
            alt="ALZ Claude 选择 Anthropic Messages，默认模型填 Opus，勾选用于新对话，先测试再保存"
            width={1020}
            height={496}
          />
        </details>
        <details>
          <summary>查看 GPT 填写截图</summary>
          <Screenshot
            src="/static/images/manual/hermes-gui-04.png"
            alt="ALZ GPT 选择 Chat Completions，默认模型填 GPT，勾选用于新对话，先测试再保存"
            width={1020}
            height={496}
          />
        </details>
        <p>
          手动填入一个完整的默认模型
          ID，「上下文」留空即可。可取消「发现模型」，勾选「用于新对话」。在「API
          密钥」中填入令牌，点「测试」，确认对应模式的路由已响应后点「保存」。
        </p>
      </section>
      <section>
        <h2>启用端点并验证对话</h2>
        <p>
          在「自定义端点」列表中，确认目标端点标有「已启用」。切换时点对应行的「使用」，再到「对话 →
          新建对话」，核对输入框下方的模型，发送「只回复 OK」测试连接。
        </p>
        <details>
          <summary>查看已启用的端点和切换按钮</summary>
          <Screenshot
            src="/static/images/manual/hermes-endpoints.png"
            alt="点右上角的新建端点可以添加端点。ALZ Claude 已启用，点 ALZ GPT 右侧的使用即可切换"
            width={1052}
            height={302}
          />
        </details>
        <details>
          <summary>能回复，为什么 Claude 缓存用量还是零？</summary>
          <p>
            短消息只适合测试连通性。用足够长且开头一致的内容，在同一会话连续提问。若能查看接口返回的
            usage，首次写入看 <code>cache_creation_input_tokens</code>，后续命中看{' '}
            <code>cache_read_input_tokens</code>。已有缓存时也可能直接命中。
          </p>
          <p>
            若两项一直为零，先检查端点是否选择了 Anthropic
            Messages，再核对模型的最短缓存长度、前缀是否改变和缓存有效期。详见
            <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching">
              Claude 提示缓存文档
            </a>
            。
          </p>
        </details>
      </section>
    </>
  )
}
