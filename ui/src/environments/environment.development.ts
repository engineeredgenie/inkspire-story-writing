const apiUrl: string = 'http://localhost:3000/api';
const authUrl: string = `${apiUrl}/auth`;
const storyUrl: string = `${apiUrl}/story`;

export const environment = {
  auth: {
    signUp: `${authUrl}/signup`,
    signIn: `${authUrl}/signin`
  },
  story: {
    create: storyUrl,
    list: storyUrl,
    get: storyUrl,
    update: storyUrl,
    delete: storyUrl,
    reorder: storyUrl + '/reorder'
  }
};
