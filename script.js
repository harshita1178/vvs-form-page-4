// PASSWORD
const passwords = ["vvsmember","ANIMELOVER11","TGDARK11"];

function checkPass(){
  const input = document.getElementById("passInput").value;
  const spinner = document.getElementById("spinner");

  if(passwords.includes(input)){
    spinner.style.display="block";
    setTimeout(()=>{
      document.getElementById("lockScreen").style.display="none";
    },7000);
  } else {
    document.getElementById("errorMsg").innerHTML =
      "Access Denied. Contact: voixversepromo@gmail.com";
  }
}

// VERIFY
function verify(){
  const tgid = document.getElementById("tgid").value.trim();
  if(tgid===""){
    alert("Enter TG ID");
    return;
  }
  document.getElementById("formSection").style.display="block";
}

// RULES
let page = 0;

const rules = [
{
title:"Don't abuse",
text:`All users who are a part of Voixverse Studio are strictly required to maintain a respectful and controlled environment at all times. Any form of abusive language, offensive statements, disrespectful behavior, or unnecessary negativity is completely prohibited within the system. This includes indirect insults, sarcasm that may hurt others, or any action that creates discomfort for another participant. The platform is designed to help individuals grow, learn, and collaborate effectively, and such an environment can only be maintained when users follow proper communication standards. Violating this rule may lead to warnings, temporary restrictions, or permanent removal depending on the seriousness of the situation. Repeated offenses will not be tolerated under any circumstances as maintaining discipline is a top priority. Every participant is expected to behave professionally so that the platform remains safe, positive, and productive for everyone involved.`
},
{
title:"Respect Magicman",
text:`Every participant must show complete respect towards their assigned mentor, known as Magicman. The mentor plays an important role in guiding users, improving their skills, and ensuring proper development throughout the system. Any form of disrespect, argument, or ignorance towards instructions will be treated as a serious violation. This system is built for growth, and guidance from the mentor is essential for success. Ignoring or challenging instructions without valid reason can disrupt both personal progress and system balance. Therefore, maintaining discipline and respect is mandatory at all times. Any violation may result in strict action, including warnings, suspension, or removal depending on the situation. A respectful attitude ensures better learning, smoother communication, and overall system stability.`
},
{
title:"No DM without permission",
text:`Users are not allowed to directly message any other member without prior approval from the administration. This rule is implemented to prevent spam, harassment, and misuse of personal access within the system. Allowing unrestricted communication can lead to disturbance, privacy issues, and unnecessary conflicts among users. Therefore, all communication must take place through proper channels unless permission is granted. Any attempt to bypass this rule will be treated as a violation and may lead to immediate action. Depending on the severity, consequences may include restricted access, warnings, or complete removal from the platform. This rule ensures that the environment remains controlled, safe, and comfortable for every participant.`
},
{
title:"No own dubbing group",
text:`Participants are strictly prohibited from creating, managing, or promoting their own dubbing groups without official permission. This rule exists to maintain system integrity, prevent conflicts of interest, and ensure that all users remain focused within the main platform. External group creation can lead to divided attention, misuse of skills learned here, and instability within the system. Therefore, any such activity without approval will be treated as a serious violation. The platform is designed to provide all necessary opportunities for growth, and external interference is not required. Violating this rule may result in strict disciplinary actions, including suspension or permanent removal. Maintaining unity within the platform ensures fairness and consistency for all users.`
},
{
title:"No sharing personal info",
text:`Sharing personal information such as phone numbers, email addresses, voice recordings, or any private data without permission is strictly prohibited. This rule is designed to protect user privacy and prevent misuse of sensitive information. Once such data is shared without control, it may lead to risks that cannot be managed by the system. Therefore, users must be careful and responsible while handling personal details. If any user chooses to ignore this rule, they will be fully responsible for any consequences that arise. Voixverse Studio will not be held liable for any issues resulting from unauthorized sharing. Protecting personal information is essential for maintaining a safe and secure environment for everyone involved.`
},
{
title:"No Refund Policy",
text:`All services, participation, and training provided under Voixverse Studio are strictly non-refundable. This policy exists due to the nature of digital learning, time investment, and resource allocation that is provided to every participant. Once access is granted, the value is already delivered in terms of knowledge and opportunity. The system is built to help you grow and develop skills for your future, which is why refunds are not applicable. We are committed to teaching you everything necessary for your progress, and this commitment replaces the concept of monetary return. If you wish to know more details, you may contact our official email Voixversepromo@gmail.com. This platform operates under the supervision of our owner, Magic Man, ensuring proper structure and fairness in all aspects.`
}
];

// OPEN / CLOSE
function openRules(){
  document.getElementById("rulesScreen").style.display="flex";
  showRule();
}

function closeRules(){
  document.getElementById("rulesScreen").style.display="none";
}

// SHOW (NO ANIMATION)
function showRule(){
  document.getElementById("ruleTitle").innerText = rules[page].title;
  document.getElementById("rulesContent").innerText = rules[page].text;
  document.getElementById("pageNo").innerText = (page+1) + "/" + rules.length;
}

// NAV
function nextRule(){
  if(page < rules.length-1){
    page++;
    showRule();
  }
}

function prevRule(){
  if(page > 0){
    page--;
    showRule();
  }
}