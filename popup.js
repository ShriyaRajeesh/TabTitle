document.addEventListener('DOMContentLoaded', ()=>{
    const btn = document.getElementById('getTittleBtn');
    const titleBox = document.getElementById('titleBox');

    btn.addEventListener('click', async()=>{
        try{
            const tabs= await chrome.tabs.query({
                active : true , 
                currentWindow : true
            });

            if(tabs && tabs.length>0){
                const activeTab = tabs[0];

                const title = activeTab.title || 'No title available'; 
                titleBox.classList.remove('placeholder');
                titleBox.textContent = title ; 
            }else {
                titleBox.textContent= 'No active tab found '; 

            }
        }catch(err){
            console.log(err);
        }
    } )
})