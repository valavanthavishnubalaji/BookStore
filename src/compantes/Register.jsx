import { useState } from "react";

export const Register=()=>{
  return (
    <div >
      <center>
      <h2 >User Registration</h2>
<hr></hr>
      <form >
        <table >
          <tbody>
            <tr>
              <td><label>Full Name</label></td>
            </tr>
            <tr>
              <td><input type="text" placeholder="Enter your name" /></td>
            </tr>
            <tr>
              <td><label>Email</label></td>
            </tr>
            <tr>
              <td><input type="email" placeholder="Enter your email" /></td>
            </tr>
            <tr>
              <td><label>Password</label></td>
            </tr>
            <tr>
              <td><input type="password" placeholder="Enter password" /></td>
            </tr>
            <tr>
              <td><label>Phone Number</label></td>
            </tr>
            <tr>
              <td><input type="tel" placeholder="Enter phone number" /></td>
            </tr>
            <tr>
              <td>
                <button type="submit">Register</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
      <hr></hr>
      <h2>Thank you for your registration!</h2>
      </center>
      <hr></hr>
    </div>
  )
}

