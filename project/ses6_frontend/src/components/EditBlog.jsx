import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const EditBlog = () => {

    const [blog, setBlog] = useState({})
    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`http://localhost:4000/blog/blog/${id}`)
            .then((res) => setBlog(res.data))
            .catch((err) => console.log(err))
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.put(`http://localhost:4000/blog/${id}`, blog)
            .then((res) => navigate(`/${id}`))
            .catch((err) => console.log(err))
    }

    return (
        <div>
            <div
                className="container"
            >
                <div
                    className="row justify-content-center align-items-center g-2"
                >
                    <div className="col">
                        <div className="card">

                            <div className="card-body">
                                <h4 className="card-title">Edit Blog</h4>
                                <form onSubmit={ handleSubmit }>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            value={ blog.title }
                                            onChange={ (e) => setBlog({ ...blog, title: e.target.value }) }
                                        />
                                        <label for="formId1">Title</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            value={ blog.content }
                                            onChange={ (e) => setBlog({ ...blog, content: e.target.value }) }
                                        />
                                        <label for="formId1">Content</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            value={ blog.imageUrl }
                                            onChange={ (e) => setBlog({ ...blog, imageUrl: e.target.value }) }
                                        />
                                        <label for="formId1">Image Url</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            value={ blog.author }
                                            onChange={ (e) => setBlog({ ...blog, author: e.target.value }) }
                                        />
                                        <label for="formId1">Author</label>
                                    </div>
                                    <NavLink
                                        name=""
                                        id=""
                                        className="btn btn-primary"
                                        to={ `/${id}` }
                                        role="button"
                                    >Back</NavLink>

                                    <button
                                        type="submit"
                                        className="btn btn-warning"
                                    >
                                        Edit
                                    </button>

                                </form>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default EditBlog
