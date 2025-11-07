import React, { useEffect, useState } from "react";
import { listProjectsDetail } from "../../axios/listProjects";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteTasks, getTasksByProject } from "../../../../MidTest-Module-C-03/src/axios/listTasks";

const DetailProjects = () => {
  const { id } = useParams(); // id project
  const [tasks, setTasks] = useState([]);
  const [project, setProject] = useState(null);

  const loadData = async () => {
    const tasksData = await getTasksByProject(id);
    const projectData = await listProjectsDetail(id);
    setTasks(tasksData);
    setProject(projectData);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleDelete = async (id) => {
    console.log(id)
    if (confirm("Bạn có chắc chắn muốn xoá task này?")) {
      await deleteTasks(id);
      alert("Xoá thành công!");
      loadData();
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">
        Nhiệm vụ thuộc dự án: {project?.title}
      </h2>
      <p className="text-center text-muted">{project?.description}</p>

      <div className="text-end mb-3">
         <Link to={`/tasks/form?projectId=${id}`} className="btn btn-success">
          Thêm nhiệm vụ mới
        </Link>
      </div>
      {tasks?.data?.length === 0 ? (
        <p className="text-center text-muted">Chưa có nhiệm vụ nào.</p>
      ) : (
        <table className="table table-striped text-center">
          <thead>
            <tr>
              <th>#</th>
              <th>Tên task</th>
              <th>Mô tả</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {tasks?.data?.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>{task.status}</td>
                <td>
                  <Link
                    to={`/tasks/form/${task.id}?projectId=${id}`}
                    className="btn btn-warning text-white me-2"
                  >
                    Sửa
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(task.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DetailProjects;
