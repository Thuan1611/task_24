import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { deleteProjects, listProjectsData } from '../../axios/listProjects';

const ListProjects = () => {
    const [projects,setprojects] = useState([])
    const loadData = async()=>{
        const data  = await listProjectsData();
        setprojects(data)
    }
    useEffect(()=>{
        loadData()
    },[])
    const handleDelete = async(id)=>{
      if(confirm("Are you sure")){
        await deleteProjects(id);
        alert("Xóa thành công")
        loadData()
      }
    }
    console.log(projects)
  return (
     <div>
      <button className="btn btn-success"><Link to={`/projects/form`} className="text-white">Thêm</Link></button>
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects?.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
                <td>{item.projectsId}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Xóa
                  </button>
                  <button className="btn btn-warning">
                    <Link to={`/projects/detail/${item.id}`} className="text-white">
                      Chi tiết
                    </Link>
                  </button>
                  <button className="btn btn-primary">
                    <Link to={`/projects/form/${item.id}`} className="text-white">
                      Sửa
                    </Link>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  )
}

export default ListProjects
