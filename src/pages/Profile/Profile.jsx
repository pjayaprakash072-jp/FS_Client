
import { ChevronRight, MapPin, Pencil, X } from 'lucide-react';
import { useAuth } from './../../context/useAuth';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import userService from '../../services/userService';
import { getErrorMessage } from '../../utils/api';
import { toast } from 'sonner';
import { ShoppingBag } from 'lucide-react';
const Profile = () => {
    const {user,updateUser} = useAuth();
    const [edit,setEdit] = useState(false);
    const [busy,setBusy] = useState(false);
    const [form,setForm] = useState(
        {
            name:user.name,
            email:user.email,
            phone:user.phone
            // profileImg:null
        }
    )
    const change = (e)=>{
        const {type,name,value,files} = e.target;
        setForm(
            {
                ...form,[name]:type === "file"? files[0]:value
            }
        )
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            setBusy(true);
            const formData = new FormData();
            for(const key in form){
                if(form[key] !== null && form[key] !== undefined){
                    formData.append(key,form[key])
                }
            }
            const response = await userService.update(formData);
            console.log("updated Rsponse:",response);
            updateUser(response.user);
            setEdit(false)
            toast.success("Profile Updated Successfully!");
        } catch (error) {
            console.log("Error, while updating profile!",error);
            toast.error(getErrorMessage(error));
        }finally{
            setBusy(false)
        }
    }
  return (
<section className="section">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">MY ACCOUNT</p>
            <h1 className="section-title">Your Profile</h1>
            <p className="section-description">
                Manage your personal information, saved addresses and orders.
            </p>
        </div>
    </div>

    <div className="profile-card">
        <div className="details">
            <div className="avatar">
                {(user?.name || "U")[0].toUpperCase()}
            </div>

            <div>
                <h2>{user?.name || "FoodStack User"}</h2>
                <p>{user?.email || "No email available"}</p>
            </div>

            <button
                className="button primary"
                onClick={() => setEdit(!edit)}
            >
                {
                    edit ? (
                        <X size={19} />
                    ) : (
                        <Pencil size={19} />
                    )
                }
            </button>
        </div>

        {
            edit && (
                <form className="form-grid" onSubmit={handleSubmit}>
                    <label>
                        Name
                        <input
                            className='form-input'
                            name="name"
                            value={form.name}
                            onChange={change}
                            />
                    </label>

                    <label>
                        Email
                        <input
                            className='form-input'
                            name="email"
                            value={form.email}
                            disabled
                            onChange={change}
                            />
                    </label>

                    <label>
                        Phone Number
                        <input
                            className='form-input'
                            name="phone"
                            value={form.phone}
                            onChange={change}
                        />
                    </label>

                    <button className="button primary submitbtn grid-span-2">
                        {busy ? "Saving Changes..." : "Save Changes"}
                    </button>
                </form>
            )
        }
    </div>

    <div className="section-heading">
        <div>
            <p className="section-eyebrow">ACCOUNT SETTINGS</p>
            <h2 className="section-title">Manage Your Account</h2>
            <p className="section-description">
                Access your saved information and previous orders.
            </p>
        </div>
    </div>

    <div className="profile-links">
        <Link 
        className='group'
        to="/profile/addresses"
        >
            <MapPin size={19} />
            <span>Saved Addresses</span>
            <ChevronRight />
        </Link>

        <Link 
        className='group'
        to="/orders"
        >
            <ShoppingBag size={19} />
            <span>Order History</span>
            <ChevronRight />
        </Link>
    </div>
</section>
  )
}

export default Profile