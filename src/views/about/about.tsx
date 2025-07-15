import {useEffect, type FC} from "react";
import {Form, useLoaderData, useSubmit} from "react-router";

interface IProps {}

const HomeView: FC<IProps> = () => {
    const {name} = useLoaderData(); // -- 获取路由 loader 返回的数据

    // -- 通过 useSubmit 调用 actions
    const submit = useSubmit();
    useEffect(() => {
        submit({title: "TestTitle"}, {method: "post"});
    }, []);

    return (
        <div>
            <h1>About: {name}</h1>
            <hr />
            {/* 通过 Form 调用 actions */}
            <Form method="post" navigate={false}>
                <input type="text" name="title" />
                <button type="submit">Create Todo</button>
            </Form>
        </div>
    );
};

export default HomeView;
