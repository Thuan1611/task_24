import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { addTasks, listTasksDetail, updateTasks } from "../../axios/listTasks";

const TasksForm = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId");
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isEdit) {
      listTasksDetail(id).then((data) => reset(data));
    }
  }, [id, isEdit, reset]);

  const onSubmit = async (data) => {
    const payload = { ...data, projectId: Number(projectId) };
    console.log(payload);
    if (isEdit) {
      await updateTasks(id, payload);
      alert("Cập nhật nhiệm vụ thành công!");
    } else {
      await addTasks(payload);
      alert("Thêm nhiệm vụ thành công!");
    }

    navigate(`/projects`);
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h3 className="fw-bold mb-3 text-center">
        {isEdit ? "Sửa nhiệm vụ" : "Thêm nhiệm vụ"}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Title */}
        <div className="mb-3">
          <label className="form-label">Tên nhiệm vụ</label>
          <input
            className="form-control"
            {...register("title", {
              required: "Không được để trống",
              minLength: { value: 3, message: "Tối thiểu 3 ký tự" },
            })}
          />
          {errors.title && (
            <p className="text-danger small">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label">Mô tả</label>
          <textarea className="form-control" {...register("description")} />
        </div>

        {/* Status */}
        <div className="mb-3">
          <label className="form-label">Trạng thái</label>
          <select
            className="form-control"
            {...register("status", { required: "Chọn trạng thái" })}
          >
            <option value="">-- Chọn trạng thái --</option>
            <option value="not-started">Chưa bắt đầu</option>
            <option value="in-progress">Đang thực hiện</option>
            <option value="completed">Hoàn thành</option>
          </select>
          {errors.status && (
            <p className="text-danger small">{errors.status.message}</p>
          )}
        </div>

        <button className="btn btn-success w-100" type="submit">
          {isEdit ? "Cập nhật" : "Thêm mới"}
        </button>
      </form>
    </div>
  );
};

export default TasksForm;
