const tableRowLogin = document.getElementById('insertElementHere');
const tableRowMember = document.getElementById('insertElementHereMember');
const dummyModalBlock = document.getElementById('dummyModalBlock');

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
    for (let i = 0; i < result.length; i++) {
      const html5 = `
            
            <tr>
                <th scope="row">${serialNo}</th>
                <td>${result[i].id}</td>
                <td>${result[i].userId}</td>
                <td>${result[i].userName}</td>
                <td>${result[i].userPassword}</td>
                <td><button onclick="deleteUser(${result[i].userId})" type="button" class="btn btn-outline-danger btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
  <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
</svg></button></td>
            </tr>
        `
      tableRowLogin.insertAdjacentHTML("beforeend", html5);
      // console.log(result[i].userName);
      // console.log(result[i].userPassword);
      // console.log(result[i].userId);
      serialNo += 1;
    }
    // console.log(result[1].userName);

  } catch (error) {
    console.error(error.message);
  }
}

async function deleteMember(uniqueMainQrId) {
  const url = `https://expressappqrscannercloudhosted.onrender.com/member/delete/${uniqueMainQrId}`
  try {
    const response = await fetch(url, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (err) {
    console.log(err.message);
  }
  location.reload();

}


async function deleteUser(userId) {
  const url = `https://expressappqrscannercloudhosted.onrender.com/user/delete/${userId}`
  try {
    const response = await fetch(url, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (err) {
    console.log(err.message);
  }
  location.reload();

}


async function getMemberData() {
  const url = "https://expressappqrscannercloudhosted.onrender.com/members";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const resultMember = await response.json();
    // console.log(typeof(result));
    let serialNoMember = 0;
    for (let i = 0; i < resultMember.length; i++) {
      let linktoqr = `
        https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${resultMember[i].uniqueMainQrId}
        `
      let idModal = `modal${i}`;

      let modalCode = `
        
<div class="modal fade" id=${idModal} tabindex="-1" aria-labelledby="myModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">

      <!-- Modal Header -->
      <div class="modal-header">
        <h5 class="modal-title" id="myModalLabel">QR Code</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">
        
        <img src=${linktoqr} alt="No Qr" class="img-thumbnail rounded mx-auto d-block">
        <p class="text-center">${resultMember[i].uniqueMainQrId}</p>
        <p class="text-center">${resultMember[i].memberName}</p>
      </div>

      <!-- Modal Footer -->
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <!-- <button type="button" class="btn btn-primary">Save changes</button> -->
      </div>

    </div>
  </div>
</div>        
        
        
        
        `


      const html5Member = `
            
            <tr>
                <th scope="row">${serialNoMember}</th>
                <td>${resultMember[i].serialNo}</td>
                <td>${resultMember[i].uniqueMainQrId}</td>
                <td>${resultMember[i].memberName}</td>
                <td>${resultMember[i].memberEmail}</td>
                <td><a href="#" class="link-primary" data-bs-toggle="modal" data-bs-target="#${idModal}">Show QR</a></td>
                <td><button onclick="deleteMember(${resultMember[i].uniqueMainQrId})" type="button" class="btn btn-outline-danger btn-sm"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
  <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
</svg></button></td>
            </tr>
        `
      // <td><a href=${linktoqr}  target="_blank">Show QR</a></td>
      tableRowMember.insertAdjacentHTML("beforeend", html5Member);
      dummyModalBlock.insertAdjacentHTML("beforeend", modalCode);
      // console.log(result[i].userName);
      // console.log(result[i].userPassword);
      // console.log(result[i].userId);
      serialNoMember += 1;
    }
    // console.log(result[1].userName);

  } catch (error) {
    console.error(error.message);
  }
}
getLoginData();
getMemberData();
// console.log("Hello World")