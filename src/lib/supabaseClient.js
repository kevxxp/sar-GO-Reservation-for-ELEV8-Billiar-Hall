import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export const sendPasswordResetEmail = async (email) => {
    console.log("🔐 sendPasswordResetEmail called");
    console.log("  - Email:", email);
    console.log("  - Redirect URL:", `${window.location.origin}/reset-password`);
    
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
    });
    
    console.log("📨 Supabase resetPasswordForEmail result:");
    console.log("  - Data:", data);
    console.log("  - Error:", error);
    
    return { data, error };
}

export const updatePassword = async (newPassword) => {
    console.log("🔑 updatePassword called");
    console.log("  - New password length:", newPassword.length);
    
    const { data, error } = await supabase.auth.updateUser({
        password: newPassword
    });
    
    console.log("🔄 Supabase updateUser result:");
    console.log("  - Data:", data);
    console.log("  - Error:", error);
    
    return { data, error };
}