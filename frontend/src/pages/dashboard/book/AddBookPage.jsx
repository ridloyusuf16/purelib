import {
  Button,
  Card,
  Label,
  TextInput,
  HelperText,
  Select,
  Textarea,
  Spinner
} from "flowbite-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import bookService from "../../../services/bookService";
import { useNavigate } from "react-router";

const schema = zod.object({
  title: zod.string().min(1, "Title is required."),
  author: zod.string().min(1, "Author is required."),
  category: zod.string().min(1, "Category is required."),
  isbn: zod.string(),
  publishedYear: zod.string(),
  pageCount: zod.string(),
  status: zod.enum(["Unread", "Reading", "Complete"]),
  note: zod.string()
});

const category = [
  "Fiction",
  "Non-Fiction",
  "Technology",
  "Self-Development",
  "History",
  "Other",
];

export default function AddBookPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields, isSubmitted, isLoading },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "all",
    defaultValues: {
      title: "",
      author: "",
      isbn: "",
      category: "",
      publishedYear: "",
      pageCount: "",
      status: "Unread",
      note: ""
    },
  });
  const navigate = useNavigate();

  const getFieldColor = (name) => {
    const hasInteracted = Boolean(
      touchedFields[name] || dirtyFields[name] || isSubmitted,
    );

    if (!hasInteracted) return "default";
    if (errors[name]) return "failure";
    return "success";
  };

  const onSubmit = async (payload) => {
    const response = await bookService.createBook(payload);

    if(response){
      console.log(response)
      navigate("/dashboard/books")
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-semibold text-lg">Add Book</h2>
      </div>
      <Card className="max-w-lg">
        <form
          className="flex flex-col gap-4"
          method="post"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <div className="mb-2 block">
              <Label htmlFor="title" color={getFieldColor("title")}>
                Title <span className="font-sm text-red-800">*</span>
              </Label>
            </div>
            <TextInput
              id="title"
              type="text"
              name="title"
              color={getFieldColor("title")}
              {...register("title")}
            />
            {errors.title && <HelperText>{errors.title.message}</HelperText>}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="author" color={getFieldColor("author")}>
                Author <span className="font-sm text-red-800">*</span>
              </Label>
            </div>
            <TextInput
              id="author"
              type="text"
              name="author"
              color={getFieldColor("author")}
              {...register("author")}
            />
            {errors.author && <HelperText>{errors.author.message}</HelperText>}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="isbn" color={getFieldColor("isbn")}>
                ISBN
              </Label>
            </div>
            <TextInput
              id="isbn"
              type="text"
              name="isbn"
              color={getFieldColor("isbn")}
              {...register("isbn")}
            />
            {errors.isbn && <HelperText>{errors.isbn.message}</HelperText>}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="category" color={getFieldColor("category")}>
                Category <span className="font-sm text-red-800">*</span>
              </Label>
            </div>
            <Select
              id="category"
              name="category"
              color={getFieldColor("category")}
              {...register("category")}
            >
              <option value="">Select category</option>
              {category.map((item, index) => (
                <option key={index} value={item}>{item}</option>
              ))}
            </Select>
            {errors.category && (
              <HelperText>{errors.category.message}</HelperText>
            )}
          </div>
          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="publishedYear"
                color={getFieldColor("publishedYear")}
              >
                Publish Year
              </Label>
            </div>
            <TextInput
              id="publishedYear"
              type="text"
              name="publishedYear"
              color={getFieldColor("publishedYear")}
              {...register("publishedYear")}
            />
            {errors.publishedYear && (
              <HelperText>{errors.publishedYear.message}</HelperText>
            )}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="pageCount" color={getFieldColor("pageCount")}>
                Page Count
              </Label>
            </div>
            <TextInput
              id="pageCount"
              type="text"
              name="pageCount"
              color={getFieldColor("pageCount")}
              {...register("pageCount")}
            />
            {errors.pageCount && (
              <HelperText>{errors.pageCount.message}</HelperText>
            )}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="status" color={getFieldColor("status")}>
                Status
              </Label>
            </div>
            <Select
              id="status"
              name="status"
              color={getFieldColor("status")}
              defaultValue=""
              {...register("status")}
            >
              <option value="Unread">Unread</option>
              <option value="Reading">Reading</option>
              <option value="Complete">Complete</option>
            </Select>
            {errors.status && <HelperText>{errors.status.message}</HelperText>}
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="note" color={getFieldColor("note")}>
                Note
              </Label>
            </div>
            <Textarea
              id="note"
              name="note"
              rows={4}
              color={getFieldColor("note")}
              {...register("note")}
            />
            {errors.note && <HelperText>{errors.note.message}</HelperText>}
          </div>
          <Button
            type="submit"
            className="bg-brand-primary hover:bg-brand-secondary"
          >
            {
              isLoading ? (
                <>
                  <Spinner aria-label="Spinner button example" size="sm" light />
                  <span className="pl-3">Loading...</span>
                </>
              ) : "Submit"
            }
          </Button>
        </form>
      </Card>
    </div>
  );
}
