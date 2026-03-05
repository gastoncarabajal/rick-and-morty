 const apiUrl = 'https://rickandmortyapi.com/api/character';

         
 async function getcharacter (){
     try{   
        const response  = await  fetch(apiUrl);
        const data = await response.json ();
        
        console.log(data.results)
        } catch (error){
            console.log('error:')
        }
       
    }
    getcharacter()