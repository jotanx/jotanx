# HACK.STACK

Catálogo visual, responsivo e pesquisável de projetos open source para pesquisa de segurança autorizada e defesa.

## Site público

O projeto inclui publicação automática pelo GitHub Pages. Depois de enviar o repositório ao GitHub:

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment**, selecione **GitHub Actions**.
3. Execute o workflow **Publicar no GitHub Pages** ou envie um commit para `main`/`work`.
4. A URL pública será exibida no resumo da execução, normalmente no formato `https://usuario.github.io/repositorio/`.

Todos os caminhos do site são relativos, portanto ele funciona tanto em um domínio público quanto em uma subpasta do GitHub Pages.

## Executar localmente

```bash
python3 -m http.server 4173
```

Abra `http://localhost:4173` no navegador. Esse endereço é apenas para desenvolvimento; a versão compartilhável deve usar a URL fornecida pelo GitHub Pages.

> Use ferramentas de segurança apenas em sistemas próprios ou com autorização explícita.
