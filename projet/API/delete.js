import fetch from "node-fetch";
import API_URL from "./apiUrl.js";

// Mutation GraphQL pour supprimer un utilisateur
const DELETE_USER = `
mutation DeleteUser($where: UserWhere) {
  deleteUsers(where: $where) {
    nodesDeleted
    relationshipsDeleted
  }
}
`;

// Supprime un utilisateur via l'API GraphQL
export function deleteUser(userId, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      query: DELETE_USER,
      variables: {
        where: {
          username: userId,
        },
      },
    }),
  })
    .then(response => response.json())
    .then(jsonResponse => {
      if (jsonResponse.errors) {
        throw jsonResponse.errors[0];
      }
      return jsonResponse.data.deleteUsers.nodesDeleted;
    })
    .catch(error => {
      throw error;
    });
}

