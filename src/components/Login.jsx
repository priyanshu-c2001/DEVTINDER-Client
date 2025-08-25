import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setLoginForm] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${BASE_URL}/login`, {
        emailId,
        password
      }, {
        withCredentials: true
      });
      dispatch(addUser(response?.data));
      navigate('/');
    } catch (err) {
      setError(err?.response?.data || "Something went Wrong!");
    }
  };

  const handleSignup = async () => {
    setError('');
    try {
      const res=await axios.post(`${BASE_URL}signup`, {
        firstName,
        lastName,
        emailId,
        password
      }, {
        withCredentials: true,
      });
      dispatch(addUser(res?.data?.data));
      navigate('/profile');
    } catch (err) {
      setError(err?.response?.data?.message || "Signup failed. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="card card-dash bg-base-300 w-96 mt-36">
        <div className="card-body flex flex-col gap-6">
          <h2 className="card-title justify-center text-2xl font-bold">{isLoginForm ? "Login" : "Signup"}</h2>
          <div className="flex flex-col gap-4">
            {!isLoginForm && <>

              <label className="form-control w-full">
                <div className="label"><span className="label-text">First Name:</span></div>
                <input
                  type="text"
                  placeholder="Enter Your FirstName"
                  value={firstName}
                  className="input input-bordered w-full"
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </label>

              <label className="form-control w-full">
                <div className="label"><span className="label-text">Last Name:</span></div>
                <input
                  type="text"
                  placeholder="Enter Your LastName"
                  value={lastName}
                  className="input input-bordered w-full"
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </label> </>}
            <label className="input validator">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="mail@site.com" value={emailId} onChange={(e) => setEmailId(e.target.value)} required />
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>
          <div>
            <label className="input validator">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                </g>
              </svg>
              <input
                type="password"
                required
                placeholder="Password"
                minLength="8"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && <p className="text-error mt-2 text-sm">{error}</p>}
            <p className="validator-hint hidden">
              Must be more than 8 characters, including
              <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
            </p>
          </div>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={isLoginForm? handleLogin: handleSignup}>{isLoginForm ? 'Login' : 'Signup'}</button>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p>
          {isLoginForm ? "Don't have an account? ": "Already have an account? "}
          
          <span
            className="link link-primary cursor-pointer"
            onClick={() =>{
              setLoginForm(!isLoginForm);
              setError('');
            } }
          >
            {!isLoginForm ? 'Login' : 'Signup'}
          </span>
        </p>
      </div>

    </div>
  );
};

export default Login;