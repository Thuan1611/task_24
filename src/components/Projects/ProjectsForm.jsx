import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { addProjects, listProjectsDetail, updateProjects } from "../../axios/listProjects";

const ProjectsForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isEdit) {
      listProjectsDetail(id).then((data) => reset(data));
    }
  }, [id, isEdit, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await updateProjects(id, data);
        alert("Cập nhật dự án thành công!");
      } else {
        await addProjects(data);
        alert("Thêm dự án thành công!");
      }
      navigate("/projects");
    } catch (error) {
      alert("Có lỗi xảy ra!");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="fw-bold mb-3 text-center">
        {isEdit ? "Sửa dự án" : "Thêm dự án"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Title */}
        <div className="mb-3">
          <label className="form-label">Tên dự án</label>
          <input
            className="form-control"
            {...register("title", {
              required: "Title là bắt buộc",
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
          <textarea
            className="form-control"
            rows="3"
            {...register("description")}
          ></textarea>
        </div>

        {/* Status */}
        <div className="mb-3">
          <label className="form-label">Trạng thái</label>
          <select
            className="form-select"
            {...register("status", { required: "Status là bắt buộc" })}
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

        <button className="btn btn-primary w-100" type="submit">
          {isEdit ? "Cập nhật" : "Thêm mới"}
        </button>
      </form>
    </div>
  );
};

export default ProjectsForm;
