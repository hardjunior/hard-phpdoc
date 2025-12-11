# Hard PHPDoc

Geração automática de PHPDoc para projetos PHP diretamente no VSCode.

---

## Descrição

O **Hard PHPDoc** é uma extensão para **Visual Studio Code** que permite gerar **PHPDoc completo** automaticamente para **classes, propriedades e métodos** em projetos PHP.  
Ele sugere tipos de parâmetros, tipos de retorno, descrições básicas e ainda permite inserir tags como `@method`, `@api` e `@depends`.

Com isso, você mantém seu código **documentado**, **padronizado** e pronto para análise estática ou ferramentas de documentação.

---

## Funcionalidades

- Geração automática de PHPDoc para **classes, propriedades e métodos**.
- Detecção de **tipos de parâmetros** e **tipos de retorno**.
- Sugestão de **descrições de parâmetros** (`name`, `id`, `email`, `date`, etc.).
- Suporte a tags extras:  
  - `@method` → tipo de método HTTP (GET, POST, PUT, DELETE)  
  - `@api` → tipo de API (Web, API)  
  - `@depends` → métodos dependentes
- Configuração de **autor, email, URL, package e category** via settings do VSCode.
- Atalhos configuráveis para gerar PHPDoc rapidamente.

---

## Instalação

1. Clone o repositório:

`bash
git clone https://github.com/hardjunior/hard-phpdoc.git
cd hard-phpdoc
`

2. Instale as dependências:

`bash
npm install
`

3. Empacote a extensão para VSCode:

`bash
npm run package
# ou
vsce package
`

4. Instale o .vsix gerado no VSCode.

---

## Comandos da Extensão

- Gerar PHPDoc na seleção atual  
  Comando: Hard PHPDoc: Gerar na seleção atual  
  Atalho padrão: Ctrl + Alt + I

- Gerar PHPDoc para todo o arquivo  
  Comando: Hard PHPDoc: Gerar para todo o arquivo  
  Atalho padrão: Ctrl + Shift + Alt + I

---

## Configurações

Você pode configurar informações padrão da extensão em:  

File > Preferences > Settings > Extensions > Hard PHPDoc

Configuração|Tipo|Default|Descrição  
hardphpdoc.authorName|string|Hard|Nome do autor  
hardphpdoc.authorEmail|string|email@dominio.com|Email do autor  
hardphpdoc.baseUrl|string|https://url|URL base do projeto  
hardphpdoc.package|string|Controller|Package padrão  
hardphpdoc.category|string|Class|Categoria padrão

---

## Exemplo de PHPDoc gerado

`php
/**
 * Cria um novo usuário
 *
 * @param string $name // Nome do usuário
 * @param string $email // Email
 * @param string $password // Senha
 * @method POST
 * @api Web
 * @return User
 */
function createUser($name, $email, $password) {
    // código da função
}
`

---

## Contribuindo

Contribuições são bem-vindas! Siga os passos abaixo:

1. Fork o repositório.  
2. Crie uma branch: git checkout -b feature/nome-da-feature  
3. Faça suas alterações.  
4. Teste a extensão no VSCode.  
5. Abra um Pull Request descrevendo suas alterações.

---

## Licença

MIT License. Veja o arquivo LICENSE para mais detalhes.

---

## Contato

Relate problemas ou sugestões em: Issues no GitHub
