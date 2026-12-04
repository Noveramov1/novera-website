(function(){
  const URL="https://wxydfsgowpcckybtksqe.supabase.co";
  const KEY="sb_publishable_Myz3FhPBOJx3Vwn8_mFxGQ_-Gteb0v4";
  const forms=document.getElementById("member-auth-forms"), session=document.getElementById("member-session");
  const login=document.getElementById("member-login-form"), register=document.getElementById("member-register-form");
  const status=document.getElementById("member-auth-status"), welcome=document.getElementById("member-welcome");
  if(!window.supabase){status.textContent="The account service did not load. Refresh and try again.";return;}
  const client=window.supabase.createClient(URL,KEY);
  const say=(message,state)=>{status.textContent=message;status.dataset.state=state||"";};
  const busy=(form,on)=>{const b=form.querySelector('button[type="submit"]');b.disabled=on;};
  function setMode(mode){
    const registering=mode==="register";login.hidden=registering;register.hidden=!registering;
    document.getElementById("show-login").classList.toggle("active",!registering);
    document.getElementById("show-register").classList.toggle("active",registering);
    document.getElementById("show-login").setAttribute("aria-selected",String(!registering));
    document.getElementById("show-register").setAttribute("aria-selected",String(registering));say("");
  }
  document.getElementById("show-login").addEventListener("click",()=>setMode("login"));
  document.getElementById("show-register").addEventListener("click",()=>setMode("register"));
  login.addEventListener("submit",async e=>{
    e.preventDefault();if(!login.reportValidity())return;busy(login,true);say("Signing you in…");
    try{const {error}=await client.auth.signInWithPassword({email:document.getElementById("login-email").value.trim(),password:document.getElementById("login-password").value});if(error)throw error;say("Signed in.","success");}
    catch(err){say(err.message||"Sign-in failed. Check your details and try again.","error");}
    finally{busy(login,false);}
  });
  register.addEventListener("submit",async e=>{
    e.preventDefault();if(!register.reportValidity())return;if(!document.getElementById("member-consent").checked)return;
    busy(register,true);say("Creating your account…");
    try{
      const {data,error}=await client.auth.signUp({
        email:document.getElementById("register-email").value.trim(),
        password:document.getElementById("register-password").value,
        options:{data:{preferred_name:document.getElementById("register-name").value.trim()},emailRedirectTo:location.href.split("#")[0]}
      });
      if(error)throw error;
      if(data.session){say("Account created and signed in.","success");}
      else{say("Account request received. Check your email for the confirmation link before signing in.","success");}
      register.reset();
    }catch(err){say(err.message||"Account creation failed. Please try again.","error");}
    finally{busy(register,false);}
  });
  document.getElementById("forgot-password").addEventListener("click",async()=>{
    const email=document.getElementById("login-email").value.trim();
    if(!email){say("Enter your email address first, then choose Forgot password.","error");return;}
    say("Sending password reset email…");
    const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:location.href.split("#")[0]});
    say(error?error.message:"If an account exists for that address, a password reset email has been sent.",error?"error":"success");
  });
  document.getElementById("sign-out").addEventListener("click",async()=>{
    const {error}=await client.auth.signOut();if(error){say(error.message,"error");return;}showSignedOut();
  });
  function showSignedOut(){session.hidden=true;forms.hidden=false;setMode("login");}
  function showSignedIn(user){
    forms.hidden=true;session.hidden=false;
    const name=user.user_metadata&&user.user_metadata.preferred_name;
    welcome.textContent="Signed in as "+(name||user.email||"your account")+".";
  }
  client.auth.onAuthStateChange((_event,currentSession)=>{if(currentSession&&currentSession.user)showSignedIn(currentSession.user);else showSignedOut();});
  client.auth.getSession().then(({data,error})=>{if(error)say("Could not check your session. Refresh the page.","error");else if(data.session)showSignedIn(data.session.user);});
})();