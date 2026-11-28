const SUPABASE_URL = "https://hbqktsqamizkiaegvrzm.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_loOkPoo6AuiqCMkjD5z2Gg_oDZiG0h2";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);