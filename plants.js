
  const searchInput = document.getElementById('search');
  const plants = document.querySelectorAll('.plant');


  const notListedMsg = document.createElement('p');
  notListedMsg.textContent = "❌ Not listed";
  notListedMsg.style.textAlign = "center";
  notListedMsg.style.color = "red";
  notListedMsg.style.fontWeight = "bold";
  notListedMsg.style.display = "none"; 
  document.querySelector('.plants').appendChild(notListedMsg);


  searchInput.addEventListener('input', function () {
    const query = searchInput.value.toLowerCase();
    let matchFound = false;

    plants.forEach(plant => {
      const name = plant.querySelector('.plant-name').textContent.toLowerCase();
      if (name.includes(query)) {
        plant.style.display = '';
        matchFound = true;
      } else {
        plant.style.display = 'none';
      }
    });


    notListedMsg.style.display = matchFound ? "none" : "block";
  });
  


