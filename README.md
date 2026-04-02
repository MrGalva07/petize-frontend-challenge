================================================================================
                               GITHUB EXPLORER
================================================================================

Autor: Lucas Galvão (MrGalva07)
LinkedIn: https://www.linkedin.com/in/olucasgalvao/
GitHub: https://github.com/MrGalva07
Email: lucasdev0707@gmail.com
Deploy: https://petize-frontend-challenge.vercel.app

================================================================================
                            SOBRE O PROJETO
================================================================================

GitHub Explorer é uma aplicação web que permite buscar perfis de desenvolvedores
no GitHub e explorar seus repositórios com uma interface moderna e responsiva.

Desenvolvido como parte do processo seletivo para estágio na Petize.

🔗 Link do Deploy: https://petize-frontend-challenge.vercel.app

================================================================================
                          FUNCIONALIDADES
================================================================================

✅ Busca de usuários do GitHub
✅ Tratamento de erro para usuário não encontrado
✅ Exibição de perfil (avatar, bio, seguidores, seguindo, etc.)
✅ Botões para Twitter e GitHub (quando disponíveis)
✅ Listagem de repositórios com scroll infinito (10 em 10)
✅ Ordenação de repositórios (created, updated, pushed, full_name)
✅ Links para repositórios originais
✅ Internacionalização (Português/Inglês)
✅ Design responsivo (desktop/mobile)
✅ Validação com Zod
✅ Chakra UI como biblioteca de componentes
✅ Deploy na Vercel

================================================================================
                         TECNOLOGIAS UTILIZADAS
================================================================================

- React 18.2.0
- TypeScript 5.3.0
- Chakra UI v2.8.2
- React Router DOM 6.20.0
- Axios 1.6.0
- Zod 3.22.0
- i18next 23.7.0
- react-i18next 13.5.0
- react-intersection-observer 9.5.0
- Vite 5.0.0
- Vercel (Deploy)

================================================================================
                          ESTRUTURA DO PROJETO
================================================================================

src/
├── components/          # Componentes reutilizáveis
│   ├── common/         # Header, LanguageSwitcher, LoadingSpinner
│   ├── home/           # SearchForm
│   └── profile/        # RepoList, RepoCard, SortSelect
├── pages/              # Home, Profile, NotFound
├── services/           # API e integrações
├── models/             # Schemas Zod (User, Repo)
├── i18n/              # Traduções (PT/EN)
│   └── locales/
│       ├── en/        # Inglês
│       └── pt/        # Português
├── utils/             # Helpers e constantes
├── styles/            # Tema do Chakra UI
└── types/             # Tipos globais

================================================================================
                            PALETA DE CORES
================================================================================

#1A1A1A - Fundo principal (Grafite escuro)
#2D2D2D - Cards e containers (Grafite médio)
#3D3D3D - Bordas e divisores
#FFFFFF - Texto principal
#B0B0B0 - Texto secundário
#808080 - Texto terciário
#FF6B00 - Destaques e botões (Laranja neon)
#FF8C00 - Hover dos botões

================================================================================

                         INSTALAÇÃO E EXECUÇÃO
================================================================================

PRÉ-REQUISITOS:
- Node.js (versão 18 ou superior)
- npm ou yarn

PASSOS:

1. Clonar o repositório:
   git clone https://github.com/MrGalva07/petize-frontend-challenge.git

2. Entrar na pasta do projeto:
   cd petize-frontend-challenge

3. Instalar dependências:
   npm install

4. Configurar variáveis de ambiente (opcional):
   cp .env.example .env.local
   Editar .env.local e adicionar token do GitHub (opcional)

5. Executar o projeto:
   npm run dev

6. Acessar no navegador:
   http://localhost:3000

================================================================================
                          DEPLOY NA VERCEL
================================================================================

O projeto está disponível online em:
🔗 https://petize-frontend-challenge.vercel.app


================================================================================
          
                         USUÁRIOS PARA TESTE
================================================================================

Usuários reais do GitHub que funcionam para teste:

- facebook
- github
- vercel
- microsoft
- google
- netflix
- twitter
- reactjs
- angular
- vuejs

Ou acesse diretamente via link:
https://petize-frontend-challenge.vercel.app/profile/facebook
https://petize-frontend-challenge.vercel.app/profile/github
https://petize-frontend-challenge.vercel.app/profile/vercel

================================================================================
                           COMO USAR A APLICAÇÃO
================================================================================

1. Na página inicial, digite o username do GitHub no campo de busca
   Exemplo: facebook, github, vercel

2. Clique no botão "Buscar Usuário" ou pressione Enter

3. Na página de perfil você verá:
   - Avatar e informações do usuário
   - Botões para Twitter e GitHub (quando disponíveis)
   - Lista de repositórios

4. Para ordenar os repositórios:
   - Use o seletor "Ordenar por:"
   - Opções: Data de criação, Data de atualização, Último push, Nome

5. Role a página até o final para carregar mais repositórios (scroll infinito)

6. Para trocar o idioma:
   - Clique em "EN" (Inglês) ou "PT" (Português) no canto superior direito

7. Clique no nome de qualquer repositório para abrir no GitHub

8. Use os botões de usuários populares para testar rapidamente

================================================================================

                           VERSÃO ONLINE
================================================================================

🌐 Acesse a versão online do projeto:
   https://petize-frontend-challenge.vercel.app

📱 Teste em dispositivos móveis:
   O layout é totalmente responsivo

⚡ Performance:
   - Build otimizado com Vite
   - Scroll infinito suave
   - Carregamento rápido

================================================================================
                          CONTRIBUIÇÃO
================================================================================

Este projeto foi desenvolvido para fins de avaliação. Sugestões e melhorias
são bem-vindas através de issues ou pull requests no repositório.

Repositório: https://github.com/MrGalva07/petize-frontend-challenge

================================================================================

                         OBSERVAÇÕES FINAIS
================================================================================

O projeto foi desenvolvido seguindo boas práticas de código:
- Componentes reutilizáveis
- Separação de responsabilidades
- Tipagem forte com TypeScript
- Validação de dados com Zod
- Código limpo e documentado
- Commits semânticos
- Deploy automatizado

Diferenciais implementados:
- Tema dark moderno (Grafite + Laranja Neon)
- Interface responsiva e animada
- Botões de usuários populares na home
- Scroll infinito suave
- Deploy na Vercel com variáveis de ambiente

================================================================================
                           AGRADECIMENTOS
================================================================================

Agradeço à Petize pela oportunidade de participar deste processo seletivo
e por proporcionar um desafio que me permitiu demonstrar minhas habilidades
em desenvolvimento front-end com React, TypeScript e Chakra UI.

================================================================================
