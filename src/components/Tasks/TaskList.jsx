import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteTasks, listTasksData } from "../../axios/listTasks";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  const fetchData = async () => {
    const data = await listTasksData();
    setTasks(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Xác nhận xoá nhiệm vụ này?")) {
      await deleteTasks(id);
      alert("Xoá thành công");
      fetchData();
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between">
        <h3 className="fw-bold mb-3">Danh sách nhiệm vụ</h3>
      </div>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Tiêu đề</th>
            <th>Mô tả</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.description}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
