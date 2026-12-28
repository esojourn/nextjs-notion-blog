import Image from '@/components/Image'
import { api, models } from '@/data/manualContent'
import CodeBlock from './CodeBlock'

const providers = [
  {
    id: 'alz-claude',
    name: 'Claude',
    protocol: 'Anthropic Messages',
    url: api,
    modelIds: [models.opus, models.sonnet],
    screenshot: '/static/images/manual/dsh-claude.png',
  },
  {
    id: 'alz-gpt',
    name: 'GPT',
    protocol: 'OpenAI Responses',
    url: `${api}/v1`,
    modelIds: [models.gpt, models.sol],
    screenshot: '/static/images/manual/dsh-gpt.png',
  },
]

function Screenshot({
  summary,
  src,
  alt,
  width,
  height,
}: {
  summary: string
  src: string
  alt: string
  width: number
  height: number
}) {
  return (
    <details>
      <summary>{summary}</summary>
      <a
        href={`${process.env.BASE_PATH || ''}${src}`}
        target="_blank"
        rel="noopener noreferrer"
        title="在新标签页查看原图"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="cursor-zoom-in"
          unoptimized
        />
      </a>
    </details>
  )
}

export default function DeepSeekHarness() {
  return (
    <>
      <section>
        <h2>添加自定义模型提供商</h2>
        <details>
          <summary>启动 DeepSeek Harness 网页版</summary>
          <p>
            安装 <a href="https://nodejs.org/zh-cn/download">Node.js</a>（建议使用 24.x
            的最新补丁版，至少 24.22.3），重开终端。
            <span className="win">在项目目录打开 PowerShell，运行下方命令。</span>
            <span className="unix">进入项目目录，运行下方命令。</span>
          </p>
          <div className="win">
            <CodeBlock>npx.cmd @deepseek-ai/dsh web</CodeBlock>
          </div>
          <div className="unix">
            <CodeBlock>npx @deepseek-ai/dsh web</CodeBlock>
          </div>
          <p>
            首次运行按提示确认安装。保持终端开启，若浏览器没有自动打开，复制终端显示的本地地址访问。
          </p>
        </details>
        <p>
          首次打开时，关闭「开始使用」弹窗。若已点「添加 API Key」，选「稍后配置」。
          <strong>请勿把本站令牌填入 DeepSeek 官方密钥框。</strong>
        </p>
        <p>
          点左下角「更多 → 设置 → 模型」，在 DeepSeek API 卡片下方点「＋ 添加模型提供商」，切换到
          <strong>「自定义模型 API」</strong>。
        </p>
        <Screenshot
          summary="查看「添加模型提供商」入口"
          src="/static/images/manual/dsh-models.png"
          alt="设置的模型页，蓝框标出 DeepSeek API 卡片下方的添加模型提供商按钮"
          width={824}
          height={692}
        />
        <p className="text-sm text-gray-600 dark:text-gray-400">
          截图来自网页版 v0.4.0-rc.1，点击图片可查看原图。
        </p>
      </section>
      <section>
        <h2>填写 API 地址、协议和模型</h2>
        <p>
          按要用的模型选一组填写。一个提供商只支持一种协议，Claude 和 GPT
          都要用时，分别创建两个提供商。
        </p>
        <div className="manual-providers">
          {providers.map(({ id, name, protocol, url, modelIds, screenshot }) => (
            <div className="manual-provider" key={id}>
              <h3>{name}</h3>
              <dl>
                <dt>Provider ID</dt>
                <dd>
                  <code>{id}</code>
                </dd>
                <dt>显示名称</dt>
                <dd>ALZ {name}</dd>
                <dt>API 协议</dt>
                <dd>
                  <strong>{protocol}</strong>
                </dd>
                <dt>API 地址</dt>
                <dd>
                  <code>{url}</code>
                </dd>
                <dt>API 密钥</dt>
                <dd>在微信上收到的令牌</dd>
                <dt>模型 ID</dt>
                <dd>
                  {modelIds.map((model) => (
                    <div key={model}>
                      <code>{model}</code>
                    </div>
                  ))}
                </dd>
              </dl>
              <Screenshot
                summary={`查看 ${name} 填写截图`}
                src={screenshot}
                alt={`${id} 的自定义模型 API 表单，协议选 ${protocol}，地址填 ${url}`}
                width={564}
                height={640}
              />
            </div>
          ))}
        </div>
        <p>
          <strong>
            Claude 的地址不加 <code>/v1</code>，GPT 的地址保留 <code>/v1</code>。
          </strong>
          无需再追加 <code>/messages</code> 或 <code>/responses</code>。
        </p>
        <p>
          在「模型」下点「＋ 添加模型」，每行填一个模型 ID，至少添加一个。也可以点「获取可用模型」，
          勾选对应模型后点「更新列表」。列表为空时可手动填写。
        </p>
        <p>核对后点「创建提供商」。创建后无法修改 Provider ID，显示名称和密钥可以编辑。</p>
      </section>
      <section>
        <h2>新建会话并验证连接</h2>
        <p>
          关闭设置，点「新会话」，选择可信的项目文件夹作为工作区。点输入框右下角的「请选择模型」或当前模型名，
          在 ALZ Claude 或 ALZ GPT 下选中刚添加的模型，发送「只回复 OK」测试连接。
        </p>
        <Screenshot
          summary="查看新会话中的模型菜单"
          src="/static/images/manual/dsh-picker.png"
          alt="输入框右下角的模型菜单，按 ALZ GPT 和 ALZ Claude 分组显示已添加的模型"
          width={754}
          height={276}
        />
        <p>
          选择模型后，新会话会默认使用它。已有会话可能仍使用之前的模型。更多设置见
          <a href="https://deepseek-harness.github.io/deepseek-harness/guide/providers#添加自定义模型-api">
            官方模型配置指南
          </a>
          。
        </p>
      </section>
    </>
  )
}
