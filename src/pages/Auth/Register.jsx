import { useRef, useState } from "react"
import userService from './../../services/userService';
import { getErrorMessage } from "../../utils/api";
import useOpenModal from "../../context/useOpenModal";
import ReCAPTCHA from "react-google-recaptcha";

const initial = {
  name:"",
  email:"",
  password:"",
  phone:""
}
const Register = ({openLog}) => {
const {loginPage} = useOpenModal();
const [form,setForm] = useState(initial);
const [error,setError] = useState("");
const [busy,setBusy] = useState(false);
const captahaRef = useRef(null);
const update = (e)=>setForm(
  {
    ...form,[e.target.name]:e.target.value
  }
)

const submit = async (e)=>{
  e.preventDefault();
  setError("");
  setBusy(true);
  const captchaToken = captahaRef.current?.getValue();
  if(!captchaToken){
    setError("Please complte the CAPTCHA");
    setBusy(false);
    return;
  }
  try{
    const response = await userService.registerAuth({...form,captchaToken});
    console.log(response.data);
    loginPage();
  }catch(error){
    setError(getErrorMessage(error));
  }finally{
    setBusy(false);
  }
}

  return (
          <form className="form-grid"  onSubmit={submit}>
            <label>
              Name 
              <input
              className="form-input" 
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={update}
              autoComplete="name"
              />
            </label>
            <label>
              Email 
              <input
              className="form-input" 
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              autoComplete="email"
              onChange={update}
              />
            </label>
            <label>
              Password 
              <input
              className="form-input"
              type="password"
              name="password"
              placeholder="password"
              value={form.password}
              autoComplete="new-password"
              onChange={update}
              />
            </label>
            <label>
              Phone 
              <input
              className="form-input" 
              type="tel"
              name="phone"
              placeholder="phone"
              value={form.phone}
              autoComplete="tel"
              onChange={update}
              />
            </label>
            <label className=" msg-error span-2" role="alert">
              <ReCAPTCHA
              ref = {captahaRef}
              sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
              />
            </label>
            {error && <div className="msg-error span-2">{error}</div>}
            <button className="primary-btn full-width span-2" type="submit" disabled={busy} >{busy?"Creating...":"Create Account"}</button>
            <p className="auth-footer span-2">
              Already registered? <button type="button" onClick={openLog}>login</button>
            </p>
          </form>
  )
}

export default Register