import userModel from  "../models/user.model.js";

export const getUserData = async (req, res) => {
    try {
        const id = req.id;
        console.log('User ID:', id);
        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({success: false, message: 'User not found'});
        }

        res.status(200).json({
            success: true,
            userData: {
                fullName: user.fullName,
                email: user.email,
                isAccountVerified: user.isAccountVerified,
            }
        })

    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}