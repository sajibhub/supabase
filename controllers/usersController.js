import { supabase } from "../app.js";

export const userCreate = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                messages: "name, email and password are required."
            });
        }

        const { data: existingUser, error: fetchError } = await supabase
            .from("users")
            .select("email")
            .eq("email", email)
            .maybeSingle();

        if (fetchError) throw fetchError;

        if (existingUser) {
            return res.status(400).json({
                messages: "User already exists."
            });
        }

        // Insert new user
        const { data, error } = await supabase
            .from("users")
            .insert([{ name, email, password }])
            .select("id,name,email");

        if (error) throw error;

        return res.status(200).json({
            user: data[0]
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            messages: "Internal server error"
        });
    }
};

export const AllUsers = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("users")
            .select("id, name, email")
            .order("created_at", { ascending: true });

        if (error) throw error;

        return res.status(200).json({
            users: data
        });
    } catch (error) {
        return res.status(500).json({
            messages: "Internal server error"
        });
    }
}

export const userById = async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("users")
            .select("id, name, email")
            .eq("id", id)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                messages: "User not found"
            });
        }

        return res.status(200).json({
            user: data
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            messages: "Internal server error"
        });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        if (!id || !name) {
            return res.status(400).json({
                messages: "id and name are required."
            });
        }

        const { data: finduser, error: fetchError } = await supabase
            .from("users")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (fetchError) {
            return res.status(500).json({
                messages: "Internal server error"
            });
        }

        if (!finduser) {
            return res.status(404).json({
                messages: "User not found"
            });
        }

        const { data, error } = await supabase
            .from("users")
            .update({ name })
            .eq("id", id)
            .select("id, name, email")
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                messages: "Internal server error"
            });
        }

        return res.status(200).json({
            user: data
        });
    } catch (error) {
        return res.status(500).json({
            messages: "Internal server error"
        });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                messages: "id is required."
            });
        }

        const { data: finduser, error: fetchError } = await supabase
            .from("users")
            .select("id")
            .eq("id", id)
            .maybeSingle();

        if (fetchError) {
            return res.status(500).json({
                messages: "Internal server error"
            });
        }

        if (!finduser) {
            return res.status(404).json({
                messages: "User not found"
            });
        }

        const { error } = await supabase
            .from("users")
            .delete()
            .eq("id", id);

        if (error) {
            return res.status(500).json({
                messages: "Internal server error"
            });
        }

        return res.status(200).json({
            messages: "User deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            messages: "Internal server error"
        });
    }
}

