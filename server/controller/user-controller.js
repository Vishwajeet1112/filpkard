import User from '../model/userSchema.js';

export const userLogIn = async (request, response) => {
    try {
        let user = await User.findOne({ username: request.body.username, password: request.body.password });
        if(user) {
            return response.status(200).json(`${request.body.username} login successfull`);
        } else {
            return response.status(401).json('Invalid Login');
        }

    } catch (error) {
        response.json('Error: ', error.message);        
    }
}

export const userSignUp = async (request, response) => {
    try {
        console.log("Received signup request:", request.body);  // <-- Log input

        const exist = await User.findOne({ username: request.body.username });
        if (exist) {
            return response.status(401).json({ message: 'User already exists' });
        }

        const newUser = new User(request.body);
        await newUser.save();

        response.status(200).json({ message: 'Signup successful' });
    } catch (error) {
        console.error("Signup error:", error);  // <-- Log full error
        response.status(500).json({ message: "Internal server error", error: error.message });
    }
};






