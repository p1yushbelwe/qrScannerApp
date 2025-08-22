const tableRowLogin = document.getElementById('insertElementHere');
const tableRowMember = document.getElementById('insertElementHereMember')


async function getLoginData() {
  const url = "https://expressappqrscannercloudhosted.onrender.com/users";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    // console.log(typeof(result));
    let serialNo = 0;
    for(let i = 0; i < result.length; i++){
        const html5 = `
            
            <tr>
                <th scope="row">${serialNo}</th>
                <td>${result[i].id}</td>
                <td>${result[i].userId}</td>
                <td>${result[i].userName}</td>
                <td>${result[i].userPassword}</td>
            </tr>
        `
        tableRowLogin.insertAdjacentHTML("beforeend", html5);
        // console.log(result[i].userName);
        // console.log(result[i].userPassword);
        // console.log(result[i].userId);
        serialNo+=1;
    }
    // console.log(result[1].userName);
    
  } catch (error) {
    console.error(error.message);
  }
}


async function getMemberData() {
  const url = "https://expressappqrscannercloudhosted.onrender.com/users";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    // console.log(typeof(result));
    let serialNo = 0;
    for(let i = 0; i < result.length; i++){
        const html5 = `
            
            <tr>
                <th scope="row">${serialNo}</th>
                <td>${result[i].id}</td>
                <td>${result[i].userId}</td>
                <td>${result[i].userName}</td>
                <td>${result[i].userPassword}</td>
            </tr>
        `
        tableRowLogin.insertAdjacentHTML("beforeend", html5);
        // console.log(result[i].userName);
        // console.log(result[i].userPassword);
        // console.log(result[i].userId);
        serialNo+=1;
    }
    // console.log(result[1].userName);
    
  } catch (error) {
    console.error(error.message);
  }
}
getLoginData();
// console.log("Hello World")