// =========================
// JOURNEY STORY SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const storyText =
document.getElementById("storyText");


const storyDescription =
document.getElementById("storyDescription");





// Story scenes

const journeyScenes = [


{
title:"Who gave you permission to grow older? 😂",
description:
"I was planning to keep you as my little brother forever, but time had other plans."
},

{
title:"Breaking news: Dagi leveled up! 🎮",
description:
"New age unlocked! Skills increased, wisdom loading... but still needs some updates 😂."
},

{
title:"A serious question... 🤔",
description:
"How does it feel to be older but still act like a kid sometimes? Don't worry, we won't tell anyone."
},

{
title:"Guess what? You are famous today ⭐",
description:
"The universe stopped for a moment because someone special was born. Yes, that's you, Dagi!"
},

{
title:"Remember our old days? 😂",
description:
"We grew together, learned together, and now you have a coder sister who can debug your problems."
},

{
title:"Mission for this year 🚀",
description:
"Become stronger, smarter, happier... and please stop making your coder sister fix everything 😂."
},

{
title:"Birthday question 🎂",
description:
"Are you ready for another year of adventures, jokes, and unforgettable memories? The answer must be YES!"
}

];







let sceneIndex = 0;








// =========================
// SHOW STORY
// =========================


function showJourneyScene(){



if(!storyText || !storyDescription)
return;





storyText.style.opacity = 0;

storyDescription.style.opacity = 0;





setTimeout(()=>{



storyText.innerHTML =
journeyScenes[sceneIndex].title;



storyDescription.innerHTML =
journeyScenes[sceneIndex].description;





storyText.style.opacity = 1;

storyDescription.style.opacity = 1;





sceneIndex++;





if(sceneIndex >= journeyScenes.length){


sceneIndex = 0;


}



},1000);



}








// =========================
// START JOURNEY
// =========================


const launch =
document.getElementById("launch");



if(launch){


launch.addEventListener("click",()=>{



setTimeout(()=>{



showJourneyScene();



setInterval(()=>{


showJourneyScene();



},5000);



},2000);



});


}