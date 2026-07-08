export async function getFeaturedAnime() {
  const query = `
    query {
      Page(perPage: 10) {
        media(
          sort: TRENDING_DESC
          type: ANIME
        ) {
          id
          title {
            romaji
            english
          }
          coverImage {
            extraLarge
          }
          averageScore
          episodes
          format
        }
      }
    }
  `;

  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query }),
    cache: "no-store",
  });

  const json = await res.json();

  return json.data.Page.media;
}