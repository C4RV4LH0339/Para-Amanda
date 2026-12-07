import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://bsmpxxvkznimlmzookyh.supabase.co";
const SUPABASE_KEY = "sb_publishable__Kc0FgeLrnvTBetBY8HuNg_TkHcwwCG";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);