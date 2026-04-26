//number 8 github 
//console.log("NUMBER EIGHT")
async function getGitHubUser(): Promise<string> {
  const response = await fetch("https://api.github.com/users/octocat");
  const data = await response.json();

  const login = data.login;
  const publicRepos = data.public_repos;

  return `${login} has ${publicRepos} repos`;
}

// Run it
getGitHubUser().then((result) => console.log(result));

//number 9
//console.log("NUMBER NINE")
async function getDogImage(): Promise<string> {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await response.json();

  const message = data.message;

  return `Dog image: ${message}`;
}

// Run it
getDogImage().then((result) => console.log(result));


//number 10
//console.log("NUMBER TEN")
function getAdvice(): Promise<string> {
  return fetch("https://api.adviceslip.com/advice")
    .then((response) => response.json())
    .then((data) => {
      const advice = data.slip.advice;
      return `Advice: ${advice}`;
    });
}

// Run it
getAdvice().then((result) => console.log(result));
