import { genPageMetadata } from 'app/seo'
import Link from '@/components/Link'
import { ClaudeCode, Codex } from './Cli'
import DeepSeekHarness from './DeepSeekHarness'
import Hermes from './Hermes'
import './manual.css'

const description =
  'Hermes Agent、DeepSeek Harness、Claude Code 和 OpenAI Codex 的安装、模型配置与请求验证。'
export const metadata = genPageMetadata({ title: '操作说明', description })

function Choices({
  name,
  label,
  options,
}: {
  name: string
  label: string
  options: Record<string, string>
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="manual-options">
        {Object.entries(options).map(([id, title], index) => (
          <label key={id}>
            <input
              className="sr-only"
              type="radio"
              name={name}
              id={`r-${id}`}
              defaultChecked={index === 0}
            />
            <span>{title}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ManualPage() {
  return (
    <div className="alz-manual pt-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
        操作说明
      </h1>
      <p className="mb-6 mt-3">先选软件和系统，再按步骤接入本站 API。</p>
      <Choices
        name="prod"
        label="选择软件"
        options={{
          hermes: 'Hermes Agent',
          dsh: 'DeepSeek Harness',
          cc: 'Claude Code',
          codex: 'OpenAI Codex',
        }}
      />
      <Choices
        name="sys"
        label="选择操作系统"
        options={{ win: 'Windows', mac: 'macOS', linux: 'Linux / WSL' }}
      />

      <article className="manual-hermes" aria-label="Hermes Agent">
        <Hermes />
      </article>
      <article className="manual-dsh" aria-label="DeepSeek Harness">
        <DeepSeekHarness />
      </article>
      <article className="manual-cc" aria-label="Claude Code">
        <ClaudeCode />
      </article>
      <article className="manual-codex" aria-label="OpenAI Codex">
        <Codex />
      </article>

      <details>
        <summary>请求出错时怎么排查？</summary>
        <ul>
          <li>
            <strong>401 或 403</strong> 检查令牌是否复制完整。更换令牌后，请在 Hermes 或 DeepSeek
            Harness 中编辑对应服务商并更新密钥，或为对应的命令行工具重新运行一键配置。
          </li>
          <li>
            <strong>404</strong> 检查请求地址是否漏写或重复了 <code>/v1</code>
            ，以及接口格式是否正确。
          </li>
          <li>
            <strong>找不到模型</strong> 核对模型
            ID，保留所有连字符和小数点。如果仍然报错，请通过微信确认令牌支持哪些模型。
          </li>
        </ul>
      </details>
      <p className="manual-contact">
        请添加微信 <strong>alz-ai</strong> 获取令牌。
        <br />
        如需排查问题，请提供软件版本、模型 ID 和报错信息，截图时遮住密钥。
      </p>
      <nav aria-label="常用链接" className="manual-actions">
        <Link href="https://log.alz-ai.cn/">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 3v17h18M8 16v-5m5 5V5m5 11V8" />
          </svg>
          用量查询
        </Link>
        <Link href="https://cn1.alz-ai.cn/#/leaderboard">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v1a5 5 0 0 0 5 5m11-6h4v1a5 5 0 0 1-5 5m-5 4v6m-4 0h8" />
          </svg>
          模型排行
        </Link>
        <Link href="https://cn1.alz-ai.cn/#/pricing">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 3h9l9 9-9 9-9-9Z" />
            <circle cx="8" cy="8" r="1.25" />
          </svg>
          模型价格
        </Link>
      </nav>
    </div>
  )
}
