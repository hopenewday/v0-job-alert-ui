import * as prismic from "@prismicio/client";

export const repositoryName = "chakrirchain";

export const createClient = (config = {}) => {
  const client = prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    ...config,
  });

  return client;
};
