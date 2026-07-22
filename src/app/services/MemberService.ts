import axios from "axios";
import { serverApi } from "../../lib/config";
import { Member } from "../../lib/types/member";


class MemberService {
    private readonly path: string;

    constructor() {
        this.path = serverApi;
    }

    public async getTopUsers(): Promise<Member[]> {
        try { 
            const url = this.path + "/member/top-users";
            const result = await axios.get(url);
            console.log("getTopUsers result:", result);
            
            return result.data;
        } catch (error) {
            console.error("Error fetching getTopUsers:", error);
            throw error;
        }
    }
}

export default MemberService;