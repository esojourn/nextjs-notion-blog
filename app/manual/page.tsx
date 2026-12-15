import { genPageMetadata } from 'app/seo'
import { api } from '@/data/manualContent'
import { ClaudeCode, Codex } from './Cli'
import Hermes from './Hermes'
import './manual.css'

const description = 'Hermes Agent、Claude Code 和 OpenAI Codex 的安装、模型配置与请求验证。'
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
      <p className="mb-6 mt-3">
        先选软件和系统，再按步骤接入本站 API。请准备好
        <a href={`${api}/console/token`}>令牌</a>，并在
        <a href={`${api}/pricing`}>模型列表</a>核对可用的模型 ID 和分组。
      </p>
      <Choices
        name="prod"
        label="选择软件"
        options={{ hermes: 'Hermes Agent', cc: 'Claude Code', codex: 'OpenAI Codex' }}
      />
      <Choices
        name="sys"
        label="选择操作系统"
        options={{ win: 'Windows', mac: 'macOS', linux: 'Linux / WSL' }}
      />

      <article className="manual-hermes" aria-label="Hermes Agent">
        <Hermes />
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
            <strong>401 或 403</strong> 核对令牌是否有效、分组和模型权限是否匹配。更换令牌后，请在
            Hermes 更新服务商的 API Key，或为对应的命令行工具重新运行一键配置。
          </li>
          <li>
            <strong>404</strong> 检查请求地址是否漏写或重复了 <code>/v1</code>
            ，以及接口格式是否正确。
          </li>
          <li>
            <strong>找不到模型</strong> 从本站模型列表复制完整
            ID，保留所有连字符和小数点。确认令牌允许调用该模型。
          </li>
        </ul>
      </details>
      <p className="manual-contact">
        需要帮助可微信联系 alz-ai，请提供软件版本、模型 ID 和报错信息，截图时遮住密钥。
      </p>
    </div>
  )
}
