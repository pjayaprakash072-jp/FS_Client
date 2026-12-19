import api,{ unwrap } from './../utils/api';

const outletService = {
    getAll:async (page = 1, limit = 4, search = "")=>unwrap(
        await api.get(
            "/outlet/getall",
            {
                params:{
                    page,
                    limit,
                    search
                }
            }
        )),
    getOne:async (id)=>unwrap(await api.get(`/outlet/get/${id}`)),
    byVendor:async(vendorId)=> unwrap(await api.get(`/outlet/vendor/${vendorId}`))
}
export default outletService;
