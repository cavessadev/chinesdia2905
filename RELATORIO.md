# RELATÓRIO TÉCNICO - EVOLUÇÃO DO CRUD DE USUÁRIOS

## 1. STATUS HTTP UTILIZADOS NA API

Nesta API, seguimos as boas práticas de padronização de respostas HTTP. Abaixo estão os códigos utilizados e suas justificativas:

| Status | Significado | Quando utilizar | Exemplo na API |
| :--- | :--- | :--- | :--- |
| **200 OK** | Sucesso | Requisições que retornam dados com sucesso. | Listagem de usuários (`GET /users`) e busca por ID (`GET /users/:id`). |
| **201 Created** | Criado | Quando um novo recurso é criado com sucesso. | Cadastro de um novo usuário (`POST /users`). |
| **204 No Content** | Sem Conteúdo | Sucesso na requisição, mas não há corpo na resposta. | Exclusão de um usuário (`DELETE /users/:id`). |
| **400 Bad Request** | Requisição Inválida | Quando os dados enviados pelo cliente são inválidos. | Erros de validação do Zod (ex: e-mail inválido, nome muito curto). |
| **401 Unauthorized** | Não Autorizado | Falha na autenticação. | Tentativa de acesso sem token (pode ser implementado futuramente). |
| **403 Forbidden** | Proibido | O cliente está autenticado, mas não tem permissão para o recurso. | Tentativa de um usuário comum acessar dados de admin. |
| **404 Not Found** | Não Encontrado | O recurso solicitado não existe no servidor. | Buscar, atualizar ou deletar um usuário que não existe no banco. |
| **409 Conflict** | Conflito | Conflito com o estado atual do servidor. | Tentativa de cadastrar um e-mail que já existe no banco de dados. |
| **500 Internal Server Error** | Erro Interno | Erro inesperado no servidor. | Qualquer erro não tratado explicitamente pela aplicação. |

---

## 2. MIGRATIONS (MIGRAÇÕES)

### O que são?
Migrations são uma forma de versionamento para o banco de dados. Elas funcionam como um "Git" para a estrutura das tabelas, permitindo que as alterações no esquema (schema) sejam rastreadas ao longo do tempo.

### Por que são importantes?
- **Controle de Versão**: Permitem que toda a equipe trabalhe na mesma estrutura de banco de dados.
- **Segurança**: Evitam o uso de `synchronize: true` em produção, o que poderia causar perda acidental de dados.
- **Reprodutibilidade**: Facilitam a configuração do projeto em novos ambientes, bastando executar os comandos de migração.

---

## 3. SEEDS (SEMENTES)

### O que são?
Seeds são scripts utilizados para popular o banco de dados com dados iniciais ou fictícios.

### Qual sua utilidade?
- **Dados Iniciais**: Inserir registros obrigatórios (como um usuário administrador padrão).
- **Ambiente de Teste**: Facilitar o desenvolvimento ao fornecer uma base de dados já preenchida para testes manuais ou automatizados.
- **Padronização**: Garante que todos os desenvolvedores comecem com o mesmo conjunto de dados básicos.
