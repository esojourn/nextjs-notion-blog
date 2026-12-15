import Image from '@/components/Image'
import { api, models } from '@/data/manualContent'
import CodeBlock from './CodeBlock'

// 与 scripts/mirror-hermes.mjs 和 public/static/hermes 中的校验清单保持一致。
const version = '0.9.7'
const files = `/static/hermes/v${version}`
const mirror = `https://dl.alz-ai.cn${files}/Hermes_Agent_CN_Desktop_${version}`
const community = `https://dl-desktop.hermesagent.org.cn/v${version}`
const installer = `${community}/Hermes_Agent_CN_Desktop_${version}`
const portable = `${community}/Hermes.Agent.CN.Desktop_${version}`
const local = `${process.env.BASE_PATH || ''}${files}`
const scripts = 'https://blog.alz-ai.cn/static/scripts/hermes/v1.0.3'

function Downloads() {
  return (
    <section>
      <h2>安装 Hermes Agent 桌面版</h2>
      <p>本教程以中文社区版 v{version} 为例。安装包已包含内核，无需另装命令行工具。</p>
      <div className="win">
        <p>Windows 10 / 11（x64）可选以下任一版本。</p>
        <div className="manual-links">
          <a href={`${portable}_x64-windows-portable.zip`}>社区直链 · 免安装版 (.zip)</a>
          <a href={`${mirror}_x64-setup.exe`}>本站镜像 · 安装版 (.exe)</a>
        </div>
        <ul>
          <li>
            <strong>ZIP</strong> 将整个压缩包解压到可写目录，打开文件夹，双击{' '}
            <code>Hermes Agent CN Desktop.exe</code>。保留 <code>portable.marker</code> 和{' '}
            <code>data</code> 文件夹，配置与会话保存在这里。
          </li>
          <li>
            <strong>EXE</strong> 运行安装程序，按向导完成安装，再打开 Hermes Agent CN Desktop。
          </li>
        </ul>
        <p>
          首次启动需要解压内核。看到「正在唤醒 Hermes」请等待。若提示缺少 WebView2，先安装{' '}
          <a href="https://developer.microsoft.com/microsoft-edge/webview2/">WebView2 运行时</a>。
        </p>
        <details>
          <summary>备用下载与文件校验</summary>
          <p>
            <a href={`${installer}_x64-setup.exe`}>社区安装版</a> ·{' '}
            <a href="https://pan.baidu.com/s/1YrCijCHjA6qUzHfcKNKCMw?pwd=9545">
              百度网盘（提取码 9545）
            </a>{' '}
            · <a href="https://pan.quark.cn/s/5296160f01b1">夸克网盘</a>
          </p>
          <p>
            在下载目录打开 PowerShell，运行对应命令，将结果与下方校验清单中同名文件的 SHA-256
            值比对。
          </p>
          <CodeBlock>{`(Get-FileHash .\\Hermes.Agent.CN.Desktop_${version}_x64-windows-portable.zip -Algorithm SHA256).Hash`}</CodeBlock>
          <CodeBlock>{`(Get-FileHash .\\Hermes_Agent_CN_Desktop_${version}_x64-setup.exe -Algorithm SHA256).Hash`}</CodeBlock>
        </details>
      </div>
      <div className="mac">
        <p>
          需要 macOS 14 或更高版本。在「关于本机」查看芯片，下载对应的
          DMG，打开后将应用拖入「应用程序」。
        </p>
        <div className="manual-links">
          <a href={`${mirror}_aarch64.dmg`}>本站镜像 · Apple 芯片 (.dmg)</a>
          <a href={`${installer}_x64.dmg`}>社区直链 · Intel (.dmg)</a>
        </div>
        <p>
          社区免安装版 <a href={`${portable}_aarch64-macos-portable.zip`}>Apple 芯片 (.zip)</a> ·{' '}
          <a href={`${portable}_x64-macos-portable.zip`}>Intel (.zip)</a>
        </p>
      </div>
      <div className="linux">
        <p>
          社区版适用于有图形桌面的 Ubuntu 22.04+ 或 Debian 12+（x64）。用软件安装器打开 DEB，或给
          AppImage 添加执行权限后运行。
        </p>
        <div className="manual-links">
          <a href={`${installer}_amd64.deb`}>社区直链 · Debian / Ubuntu (.deb)</a>
          <a href={`${installer}_amd64.AppImage`}>社区直链 · AppImage</a>
        </div>
        <p>
          仅有终端的 WSL 可使用下方的官方命令行方式。需要图形界面时，可直接在 Windows 安装桌面版。
        </p>
      </div>
      <p>
        <a href="https://desktop.hermesagent.org.cn/">中文社区下载页</a> ·{' '}
        <a href={`${local}/SHA256SUMS.txt`}>SHA-256 校验清单</a> ·{' '}
        <a href={`${local}/LICENSE.txt`}>非商业许可与版权声明</a>
      </p>
      <details>
        <summary>使用 Nous Research 官方版或命令行</summary>
        <p>
          <a href="https://hermesagent.com/desktop">官方下载页</a>与
          <a href="https://hermesagent.com/docs/getting-started/installation">安装文档</a>
          提供其他安装方式。官方版的界面和数据目录与社区版有区别。
        </p>
        <p>也可使用本站备份的官方 v1.0.3 安装脚本构建桌面版。脚本仍需联网下载源码和依赖。</p>
        <div className="win">
          <CodeBlock>{`& ([scriptblock]::Create((Invoke-RestMethod '${scripts}/install.ps1'))) -IncludeDesktop`}</CodeBlock>
        </div>
        <div className="unix">
          <CodeBlock>{`curl -fsSL ${scripts}/install.sh | bash -s -- --include-desktop`}</CodeBlock>
        </div>
        <p>
          只用命令行时，去掉末尾的 <code className="win">-IncludeDesktop</code>
          <code className="unix">--include-desktop</code>。装好后重开终端，运行{' '}
          <code>hermes model</code> 设置自定义端点。Claude 选 Anthropic Messages，GPT 选 Chat
          Completions，地址见下方。若向导只提供 OpenAI 兼容格式，Claude 请按
          <a href="https://hermesagent.com/docs/integrations/providers">官方自定义服务商文档</a>
          将该服务商的 <code>transport</code> 设为 <code>anthropic_messages</code>。
        </p>
      </details>
    </section>
  )
}

function Provider({ claude }: { claude: boolean }) {
  const name = claude ? 'alz-claude' : 'alz-gpt'
  const format = claude ? 'Anthropic (Claude Code)' : 'OpenAI 兼容'
  const base = claude ? api : `${api}/v1`
  const path = claude ? '/v1/messages' : '/v1/chat/completions'
  return (
    <div className="manual-provider">
      <h3>{claude ? 'Claude · Opus / Sonnet' : 'GPT'}</h3>
      <dl>
        <dt>名称</dt>
        <dd>{name}</dd>
        <dt>接口格式</dt>
        <dd>
          <strong>{format}</strong>
        </dd>
        <dt>Base URL</dt>
        <dd>
          <code>{base}</code>
        </dd>
        <dt>API Key</dt>
        <dd>
          <a href={`${api}/console/token`}>本站令牌</a>（必填）
        </dd>
        <dt>默认模型</dt>
        <dd>
          <code>{claude ? models.opus : models.gpt}</code> 或{' '}
          <code>{claude ? models.sonnet : models.sol}</code>
        </dd>
        <dt>请求路径</dt>
        <dd>
          <code>{path}</code>
        </dd>
      </dl>
      <details>
        <summary>查看{claude ? ' Claude ' : ' GPT '}填写截图</summary>
        <Image
          src={`/static/images/manual/hermes-gui-0${claude ? 3 : 4}.png`}
          alt={`${name} 的接口格式选 ${format}，请求地址以 ${path} 结尾`}
          width={520}
          height={692}
          unoptimized
        />
      </details>
    </div>
  )
}

export default function Hermes() {
  return (
    <>
      <Downloads />
      <section>
        <h2>添加自定义服务商</h2>
        <p>
          首次启动点「配置模型」。已进入工作台时，打开「02 配置 → 模型 →
          主模型」，在「预设服务商」下点「＋ 自定义」。
        </p>
        <details>
          <summary>查看首次启动和自定义入口</summary>
          <Image
            src="/static/images/manual/hermes-gui-01.png"
            alt="开始使用 Hermes 窗口中的配置模型按钮"
            width={1240}
            height={820}
            unoptimized
          />
          <Image
            src="/static/images/manual/hermes-gui-02.png"
            alt="配置页的主模型选项卡，预设服务商第一项是自定义"
            width={1240}
            height={590}
            unoptimized
          />
        </details>
        <p className="manual-note">
          <strong>用 Opus 或 Sonnet 时，先选「Anthropic (Claude Code)」。</strong>
          只改模型名不会切换接口。保留「OpenAI 兼容」时，Opus 可能正常回复，但请求里缺少缓存标记{' '}
          <code>cache_control</code>，本站 API 无法创建对应的提示缓存。
        </p>
        <p>
          只用一类模型就填对应的一组。两类都用时，分别添加两个服务商。跨系列切换时，记得一起切换服务商。
        </p>
        <div className="manual-providers">
          <Provider claude />
          <Provider claude={false} />
        </div>
        <p>
          按上表填写 Base
          URL，核对下方自动显示的「请求地址」，不用再追加请求路径。截图里隐藏了密钥，实际配置时请填入令牌。
        </p>
        <p>
          点「刷新模型列表」后选默认模型，或手动输入完整 ID 并<strong>按回车确认</strong>
          ，再点「添加并使用」。等服务商出现「当前」标记。
        </p>
      </section>
      <section>
        <h2>新建对话，检查请求和缓存</h2>
        <p>
          进入「01 工作台 → 新建对话」，确认输入框下方的模型，发送「只回复 OK」。在
          <a href={`${api}/console/log`}>使用日志</a>中核对模型和用量。
        </p>
        <p>
          <strong>以前把 Opus 填在 OpenAI 服务商里？</strong> 回到「配置 → 模型」，按上面的 Claude
          配置新建服务商。已有正确的服务商时，选中它并点「使用此模型」。确认请求地址以{' '}
          <code>/v1/messages</code> 结尾，再新建对话。
        </p>
        <details>
          <summary>能回复，为什么缓存用量还是零？</summary>
          <p>
            短消息只适合测试连通性。用足够长且开头一致的内容，在同一会话连续提问。若能查看接口返回的
            usage，首次写入看 <code>cache_creation_input_tokens</code>，后续命中看{' '}
            <code>cache_read_input_tokens</code>。已有缓存时也可能直接命中。
          </p>
          <p>
            若两项一直为零，先检查服务商和接口格式，再核对模型的最短缓存长度、前缀是否改变和缓存有效期。详见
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
