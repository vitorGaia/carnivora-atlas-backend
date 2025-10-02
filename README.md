# 🌱 Roadmap do Projeto – Guia de Plantas Carnívoras

Bem-vindo ao roadmap oficial do nosso Guia de Plantas Carnívoras! Este documento detalha o plano de desenvolvimento do projeto, dividido em sprints com objetivos claros e entregas definidas.

Acompanhe nosso progresso e veja o que está por vir!

---

## 📌 Sprint 1 – Estrutura básica (MVP)
> 🎯 **Objetivo:** Ter um CRUD funcional de espécies e autenticação básica.

### Backend
- [x] Criar projeto `Node.js` + `Express`.
- [x] Configurar `Sequelize` + `MySQL` (utilizando Docker).
- [x] Criar models e migrations:
    - [ ] `User` (id, nome, email, senha_hash).
    - [ ] `Species` (id, nome_cientifico, nome_popular, familia, origem, dificuldade, descricao, imagem_url).
- [ ] Desenvolver rotas da API:
    - [ ] `POST /auth/register` (cadastro de usuário).
    - [ ] `POST /auth/login` (login com JWT).
    - [ ] `GET /species` (listar todas as espécies).
    - [ ] `POST /species` (criar nova espécie).
- [ ] Documentar a API com `Swagger`.

### Frontend
- [ ] Criar projeto `Vue 3` + `Vite`.
- [ ] Configurar `Vue Router` para as rotas (Home, Login, Cadastro, Espécies).
- [ ] Configurar `Pinia` para gerenciamento de estado (usuário/token).
- [ ] Criar tela inicial para listagem de espécies.
- [ ] Criar telas de Login e Cadastro.

> ✅ **Entrega final:** Usuário pode se cadastrar, logar e visualizar a lista de espécies cadastradas no banco de dados.

---

## 📌 Sprint 2 – Experiência do usuário
> 🎯 **Objetivo:** Melhorar a usabilidade e permitir o gerenciamento completo das espécies (CRUD).

### Backend
- [ ] Implementar rotas de `UPDATE` e `DELETE` para espécies.
- [ ] Proteger rotas de criação, edição e exclusão (requer autenticação JWT).
- [ ] Criar rota de perfil do usuário (`GET /users/me`).

### Frontend
- [ ] Criar página de detalhes para cada espécie.
- [ ] Desenvolver formulário para adicionar/editar uma espécie.
- [ ] Adicionar botões de "Editar" e "Deletar" na interface (visíveis apenas para usuários logados).
- [ ] Implementar layout responsivo com `Tailwind CSS`.

> ✅ **Entrega final:** Um usuário autenticado consegue cadastrar, editar e excluir espécies. Visitantes sem login conseguem apenas visualizar.

---

## 📌 Sprint 3 – Personalização
> 🎯 **Objetivo:** Deixar o sistema mais interativo e pessoal para o usuário.

### Backend
- [ ] Criar tabela `UserPlants` para a coleção pessoal do usuário.
- [ ] Desenvolver rotas da coleção:
    - [ ] `POST /userplants` (adicionar uma planta à coleção).
    - [ ] `GET /userplants` (listar a coleção do usuário logado).
- [ ] Implementar funcionalidade de upload de imagens (ex: `Cloudinary` ou `AWS S3`).

### Frontend
- [ ] Criar a página "Minha Coleção".
- [ ] Permitir que o usuário salve espécies na sua coleção.
- [ ] Implementar o upload de imagens para as plantas da coleção do usuário.

> ✅ **Entrega final:** Cada usuário pode ter sua própria coleção de plantas e adicionar fotos personalizadas.

---

## 📌 Sprint 4 – Conteúdo e comunidade
> 🎯 **Objetivo:** Adicionar mais valor ao guia com artigos e dicas, fomentando uma comunidade.

### Backend
- [ ] Criar tabela `Articles` para artigos e dicas de cultivo.
- [ ] Implementar CRUD completo para os artigos.
- [ ] (Opcional) Adicionar sistema de comentários nos artigos.

### Frontend
- [ ] Criar uma página de "Blog" para listar todos os artigos.
- [ ] Criar a visualização de um artigo individual.
- [ ] Desenvolver um formulário para criar/editar artigos (disponível apenas para usuários autenticados).

> ✅ **Entrega final:** A plataforma se torna um guia completo, com um banco de dados de espécies, coleções pessoais e artigos sobre cultivo.

---

## 📌 Sprint 5 – Extras (para brilhar no portfólio ✨)
> 🎯 **Objetivo:** Adicionar funcionalidades avançadas que demonstrem maior domínio técnico e criatividade.

- [ ] **Filtros avançados:** Implementar busca de espécies por origem, dificuldade, família, etc.
- [ ] **Integração com Mapas:** Utilizar uma API como a do Google Maps para mostrar a origem geográfica das espécies.
- [ ] **Gamificação:** Criar um sistema de níveis ou conquistas conforme o usuário adiciona mais espécies à sua coleção ou contribui com conteúdo.
- [ ] **Deploy:**
    - [ ] Backend no `Railway` ou `Render`.
    - [ ] Frontend na `Vercel` ou `Netlify`.