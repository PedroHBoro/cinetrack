## ANP 01

Site escolhido: [https://github.com/](https://github.com/)

HTML

```
URL da Solicitação https://github.com/dashboard
Método de Solicitação GET
Código de Status 200 OK
content-type text/html; charset=utf-8
```

JavaScript

```
URL da Solicitação https://github.githubassets.com/assets/react-fa5e2e82e6e0ecc0.js
Método de Solicitação GET
Código de Status 200 OK
content-type application/javascript
```

CSS

```
URL da Solicitação https://github.githubassets.com/assets/primer-primitives-7b6f781f48ff31c6.css
Método de Solicitação GET
Código de Status 200 OK
content-type text/css
```

Imagem

```
URL da Solicitação https://avatars.githubusercontent.com/u/141460701?v=4&size=64
Método de Solicitação GET
Código de Status 200 OK
content-type image/png
```

404 Forçado (Virou a página de erro 404 do github)

```
URL da Solicitação https://github.com/dashboard404
Método de Solicitação GET
Código de Status 404 Not Found
content-type text/html; charset=utf-8
```

Fetch

```
URL da Solicitação https://github.com/notifications/indicator
Método de Solicitação GET
Código de Status 200 OK
```

Essa requisição é uma leitura: o método GET só busca dados, e o caminho `/notifications/indicator` identifica o recurso (o indicador de notificações). O mesmo desenho aparece na tabela de rotas do CineTrack. A URL nomeia o recurso e o método diz a operação.

| Ação | Método | Rota |
| --- | --- | --- |
| Listar filmes | GET | /filmes |
| Ver um filme | GET | /filmes/:id |
| Adicionar filme | POST | /filmes |
| Atualizar filme | PUT | /filmes/:id |
| Remover filme | DELETE | /filmes/:id |

`GET /notifications/indicator` corresponde à linha de leitura, como `GET /filmes` e `GET /filmes/:id`. A diferença é o recurso: no GitHub é o indicador de notificações; no CineTrack, a coleção de filmes ou um filme pelo id.

Para listar os filmes na Parte 2, o CineTrack usa `GET /filmes`. A rota identifica a coleção e o método GET expressa a leitura, sem corpo na requisição. O corpo da resposta é um JSON com a lista de filmes. Cada filme traz id, título, ano, gênero, poster, nota, status e comentário. Se a URL vier com `?status=`, a lista volta só com os filmes daquele status.