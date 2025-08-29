import userModel from "../models/userModel.js";

// In userController.js
export const getUserData = async(req, res) => {
    try {
        // Now using req.body.userId instead of req.user.id
        const user = await userModel.findById(req.body.userId).select('-password');
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        
        res.json({
            success: true,
            userData: {
                name: user.name,
                email: user.email,
                isAccountVerified: user.isAccountVerified
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// export const getUserData = async(req,res) =>{
//     try {
//         const {userId} = req.body;
//         const user = userModel.findById(userId);
//         if(!user){
//             return res.json({message:"User not found"});
//         }
//         res.json({
//             success:true,
//             userData:{
//                 name:user.name,
//                 isAccountVerified: user.isAccountVerified
//             }
//         });
//     } catch (error) {
//         res.json({message: error.message})
//     }
// }