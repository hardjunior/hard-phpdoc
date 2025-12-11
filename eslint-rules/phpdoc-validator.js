/**
 * @file phpdoc-validator.js
 * ESLint rule para validar PHPDoc de funções da Hard PHPDoc
 */

export const rules = {
  "phpdoc-validator": {
    meta: {
      type: "problem",
      docs: {
        description: "Valida PHPDoc gerado pelo Hard PHPDoc (Web/API, @description, @param, @return, @depends)",
        category: "Best Practices",
        recommended: true,
      },
      schema: [],
    },
    create(context) {
      return {
        FunctionDeclaration(node) {
          const comments = context.getSourceCode().getCommentsBefore(node);
          if (!comments.length) {
            context.report({
              node,
              message: `Função "${node.id.name}" sem PHPDoc!`,
            });
            return;
          }

          const phpdoc = comments[comments.length - 1].value;

          // Valida @description
          if (!/@description/.test(phpdoc)) {
            context.report({
              node,
              message: `PHPDoc da função "${node.id.name}" precisa de @description`,
            });
          }

          // Valida @api public/private
          if (!/@api\s+(public|private)/i.test(phpdoc)) {
            context.report({
              node,
              message: `PHPDoc da função "${node.id.name}" precisa de @api public ou private`,
            });
          }

          // Valida @method (GET, POST, PUT, DELETE)
          if (!/@method\s+(GET|POST|PUT|DELETE)/i.test(phpdoc)) {
            context.report({
              node,
              message: `PHPDoc da função "${node.id.name}" precisa de @method GET|POST|PUT|DELETE`,
            });
          }

          // Pelo menos um @param
          if (!/@param\s+\w+/.test(phpdoc)) {
            context.report({
              node,
              message: `PHPDoc da função "${node.id.name}" precisa de pelo menos um @param {variável}`,
            });
          }

          // @return obrigatório
          if (!/@return/.test(phpdoc)) {
            context.report({
              node,
              message: `PHPDoc da função "${node.id.name}" precisa de @return`,
            });
          }

          // @depends opcional, mas valida sintaxe
          const dependsMatches = phpdoc.match(/@depends\s+[\w]+/g);
          if (dependsMatches) {
            dependsMatches.forEach((dep) => {
              if (!dep.trim().match(/^@depends\s+\w+$/)) {
                context.report({
                  node,
                  message: `PHPDoc da função "${node.id.name}" possui @depends inválido: "${dep}"`,
                });
              }
            });
          }
        },
      };
    },
  },
};
