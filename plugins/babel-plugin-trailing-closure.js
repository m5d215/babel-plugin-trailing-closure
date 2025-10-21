import * as parser from '@babel/parser'
import * as t from '@babel/types'

export default function trailingClosurePlugin() {
  return {
    name: 'trailing-closure',
    visitor: {
      TaggedTemplateExpression(path) {
        const { tag, quasi } = path.node

        // 1. テンプレート内のコード文字列を取得
        const code = quasi.quasis
          .map(q => q.value.cooked)
          .join('')
          .trim()

        // 2. パース
        const inner = parser.parse(code, {
          sourceType: 'module',
          plugins: ['jsx', 'typescript'],
        })

        let bodyNode

        // 3. 内部のASTがすでに単一のBlockStatementならそれを使う
        if (
          inner.program.body.length === 1 &&
          t.isBlockStatement(inner.program.body[0])
        ) {
          bodyNode = inner.program.body[0]
        } else {
          bodyNode = t.blockStatement(inner.program.body)
        }

        // 4. () => { ... } を生成
        const arrow = t.arrowFunctionExpression([], bodyNode)

        // 5. 関数呼び出しに置き換え
        const call = t.callExpression(tag, [arrow])
        path.replaceWith(call)
      },
    },
  }
}
